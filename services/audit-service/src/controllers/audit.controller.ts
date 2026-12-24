// Copyright (c) 2023 Sourcefuse Technologies
//
// This software is released under the MIT License.
// https://opensource.org/licenses/MIT
import {
  Count,
  CountSchema,
  EntityCrudRepository,
  Filter,
  FilterExcludingWhere,
  repository,
  Where,
} from '@loopback/repository';
import {get, param, post, requestBody, response} from '@loopback/rest';
import {
  CONTENT_TYPE,
  getModelSchemaRefSF,
  IAuthUserWithPermissions,
  ITenantUtilitiesConfig,
  OPERATION_SECURITY_SPEC,
  STATUS_CODE,
  TenantUtilitiesBindings,
} from '@sourceloop/core';
import {
  authenticate,
  AuthenticationBindings,
  STRATEGY,
} from 'loopback4-authentication';
import {authorize} from 'loopback4-authorization';

import {inject, service} from '@loopback/core';
import {FileStatusKey} from '../enums/file-status-key.enum';
import {OperationKey} from '../enums/operation-key.enum';
import {PermissionKey} from '../enums/permission-key.enum';
import {
  AuditLogExportServiceBindings,
  AuditServiceBindings,
  ColumnBuilderServiceBindings,
  ExportToCsvServiceBindings,
} from '../keys';
import {CustomFilter} from '../models';
import {AuditLog, Job, MappingLog} from '../models/tenant-support';
import {
  AuditLogRepository,
  JobRepository,
  MappingLogRepository,
} from '../repositories';
import {JobProcessingService} from '../services';
import {
  ArchiveOutput,
  AuditLogExportFn,
  ColumnBuilderFn,
  ExportResponse,
  ExportToCsvFn,
  IAuditServiceConfig,
} from '../types';
import {constructWhere} from '../utils/construct-where';
const basePath = '/audit-logs';
const DEFAULT_ARCHIVE_BATCH_SIZE = 1000;
// keeps the IN (...) lists well below database parameter limits
const MAX_ARCHIVE_BATCH_SIZE = 10000;

export class AuditController {
  constructor(
    @repository(AuditLogRepository)
    public auditLogRepository: EntityCrudRepository<AuditLog, string, {}>,
    @repository(JobRepository)
    public jobRepository: EntityCrudRepository<Job, string, {}>,
    @service(JobProcessingService)
    public jobProcessingService: JobProcessingService,
    @repository(MappingLogRepository)
    public mappingLogRepository: EntityCrudRepository<MappingLog, string, {}>,
    @inject(ExportToCsvServiceBindings.EXPORT_LOGS)
    public exportToCsv: ExportToCsvFn,
    @inject(AuditLogExportServiceBindings.EXPORT_AUDIT_LOGS)
    public auditLogExportService: AuditLogExportFn,
    @inject(ColumnBuilderServiceBindings.COLUMN_BUILDER)
    public columnBuilderService: ColumnBuilderFn,
    @inject(AuthenticationBindings.CURRENT_USER)
    private readonly currentUser: IAuthUserWithPermissions,
    @inject(TenantUtilitiesBindings.Config, {optional: true})
    private readonly config?: ITenantUtilitiesConfig,
    @inject(AuditServiceBindings.Config, {optional: true})
    private readonly auditConfig?: IAuditServiceConfig,
  ) {}

  @authenticate(STRATEGY.BEARER)
  @authorize({
    permissions: [PermissionKey.CreateAudit, PermissionKey.CreateAuditNum],
  })
  @post(basePath, {
    security: OPERATION_SECURITY_SPEC,
    responses: {
      [STATUS_CODE.OK]: {
        description: 'AuditLog model instance',
        content: {[CONTENT_TYPE.JSON]: {schema: getModelSchemaRefSF(AuditLog)}},
      },
    },
  })
  async create(
    @requestBody({
      content: {
        [CONTENT_TYPE.JSON]: {
          schema: getModelSchemaRefSF(AuditLog, {
            title: 'NewAuditLog',
            exclude: ['id', 'tenantId'],
          }),
        },
      },
    })
    auditLog: Omit<AuditLog, 'id' | 'tenantId'>,
  ): Promise<AuditLog> {
    if (!this.config?.useSingleTenant) {
      auditLog.tenantId = this.currentUser.tenantId;
    }
    return this.auditLogRepository.create(auditLog);
  }

  @authenticate(STRATEGY.BEARER)
  @authorize({
    permissions: [PermissionKey.ViewAudit, PermissionKey.ViewAuditNum],
  })
  @get(`${basePath}/count`, {
    security: OPERATION_SECURITY_SPEC,
    responses: {
      [STATUS_CODE.OK]: {
        description: 'AuditLog model count',
        content: {[CONTENT_TYPE.JSON]: {schema: CountSchema}},
      },
    },
  })
  async count(@param.where(AuditLog) where?: Where<AuditLog>): Promise<Count> {
    return this.auditLogRepository.count(where);
  }

  @authenticate(STRATEGY.BEARER)
  @authorize({
    permissions: [PermissionKey.ViewAudit, PermissionKey.ViewAuditNum],
  })
  @get(`${basePath}/jobs/{jobId}`, {
    security: OPERATION_SECURITY_SPEC,
    responses: {
      [STATUS_CODE.OK]: {
        description: 'Array of AuditLog model instances',
        content: {
          [CONTENT_TYPE.JSON]: {
            schema: {
              type: 'array',
              items: getModelSchemaRefSF(Job, {includeRelations: true}),
            },
          },
        },
      },
    },
  })
  async jobStatus(
    @param.path.string('jobId')
    jobId: string,
  ): Promise<Job> {
    const job: Job = await this.jobRepository.findById(jobId);
    job.result = JSON.parse(job.result);
    await this.jobRepository.deleteById(jobId);
    return job;
  }

  @authenticate(STRATEGY.BEARER)
  @authorize({
    permissions: [PermissionKey.ViewAudit, PermissionKey.ViewAuditNum],
  })
  @get(basePath, {
    security: OPERATION_SECURITY_SPEC,
    responses: {
      [STATUS_CODE.OK]: {
        description: 'Array of AuditLog model instances',
        content: {
          [CONTENT_TYPE.JSON]: {
            schema: {
              type: 'array',
              items: getModelSchemaRefSF(AuditLog, {includeRelations: true}),
            },
          },
        },
      },
    },
  })
  async find(
    @param.query.boolean('includeArchivedLogs')
    includeArchivedLogs: boolean,
    @param.filter(AuditLog) filter?: Filter<AuditLog>,
  ): Promise<AuditLog[] | object> {
    if (includeArchivedLogs) {
      const job = await this.jobRepository.create({
        filterUsed: filter,
        status: FileStatusKey.PENDING,
        operation: OperationKey.QUERY,
      });

      // eslint-disable-next-line @typescript-eslint/no-floating-promises
      this.jobProcessingService.start(job.getId());

      return {jobId: job.getId()};
    } else {
      const result = await this.auditLogRepository.find(filter);
      return result;
    }
  }

  @authenticate(STRATEGY.BEARER)
  @authorize({
    permissions: [PermissionKey.ViewAudit, PermissionKey.ViewAuditNum],
  })
  @get(`${basePath}/{id}`, {
    security: OPERATION_SECURITY_SPEC,
    responses: {
      [STATUS_CODE.OK]: {
        description: 'AuditLog model instance',
        content: {
          [CONTENT_TYPE.JSON]: {
            schema: getModelSchemaRefSF(AuditLog, {includeRelations: true}),
          },
        },
      },
    },
  })
  async findById(
    @param.path.string('id') id: string,
    @param.filter(AuditLog, {exclude: 'where'})
    filter?: FilterExcludingWhere<AuditLog>,
  ): Promise<AuditLog> {
    return this.auditLogRepository.findById(id, filter);
  }
  @authorize({
    permissions: [PermissionKey.ArchiveLogs, PermissionKey.ArchiveLogsNum],
  })
  @authenticate(STRATEGY.BEARER)
  @post(`${basePath}/archive`, {
    security: OPERATION_SECURITY_SPEC,
    responses: {
      [STATUS_CODE.OK]: {
        description: 'Archive the Logs',
        content: {
          [CONTENT_TYPE.JSON]: {
            schema: {
              message: 'Logs archived successfully',
            },
          },
        },
      },
    },
  })
  @response(STATUS_CODE.OK, {
    description: 'Archive logs status',
    content: {
      'application/json': {
        schema: {
          type: 'object',
          properties: {
            message: {type: 'string'},
            numberOfEntriesArchived: {type: 'number'},
            key: {type: 'string'},
            keys: {type: 'array', items: {type: 'string'}},
          },
        },
      },
    },
  })
  async archive(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRefSF(CustomFilter, {
            title: 'CustomFilter',
            exclude: [],
          }),
        },
      },
    })
    customFilter: CustomFilter,
  ): Promise<ArchiveOutput> {
    const where = await constructWhere(customFilter);
    const output: ArchiveOutput = {
      message: 'Entries archived successfully',
      numberOfEntriesArchived: 0,
      key: '',
      keys: [],
    };

    /* The logs are archived in batches, so the memory used does not depend on
    how many logs match the filter */
    for await (const logs of this._findInBatches(where)) {
      if (customFilter.deleted === true) {
        await this._archiveWithEntityHistory(logs, customFilter, output);
      } else {
        await this._archiveBatch(logs, customFilter, output);
      }
    }

    if (!output.numberOfEntriesArchived) {
      output.message = 'No entry selected';
    }
    return output;
  }

  /**
   * Yields the matching logs in pages ordered by id. Each page starts after the
   * last id of the previous one, so it is safe to delete the logs of a page
   * before asking for the next.
   */
  private async *_findInBatches(
    where: Where<AuditLog>,
  ): AsyncGenerator<AuditLog[]> {
    const limit = this._archiveBatchSize();
    let logs = await this.auditLogRepository.find({
      where,
      order: ['id ASC'],
      limit,
    });
    while (logs.length) {
      const lastId = logs[logs.length - 1].id;
      const isLastPage = logs.length < limit;
      yield logs;
      if (isLastPage) return;
      logs = await this.auditLogRepository.find({
        where: {and: [where, {id: {gt: lastId}}]} as Where<AuditLog>,
        order: ['id ASC'],
        limit,
      });
    }
  }

  /**
   * Archives the selected logs together with all the other logs of the same
   * entities. The selected logs go last: if the archive fails midway they are
   * still in the database, so the next run finds the same entities again.
   */
  private async _archiveWithEntityHistory(
    selectedLogs: AuditLog[],
    customFilter: CustomFilter,
    output: ArchiveOutput,
  ): Promise<void> {
    const history = this._findInBatches({
      and: [
        {entityId: {inq: [...new Set(selectedLogs.map(log => log.entityId))]}},
        {id: {nin: selectedLogs.map(log => log.id)}},
      ],
    } as Where<AuditLog>);

    let lastBatch = selectedLogs;
    for await (const logs of history) {
      if (logs.length + selectedLogs.length <= this._archiveBatchSize()) {
        // only the last page can be this small, keep it in the same file
        lastBatch = selectedLogs.concat(logs);
      } else {
        await this._archiveBatch(logs, customFilter, output);
      }
    }
    await this._archiveBatch(lastBatch, customFilter, output);
  }

  /**
   * Uploads one batch, records its file and then deletes exactly the logs that
   * were uploaded, so logs added in the meantime are never lost.
   */
  private async _archiveBatch(
    logs: AuditLog[],
    customFilter: CustomFilter,
    output: ArchiveOutput,
  ): Promise<void> {
    const uploadKey = await this.exportToCsv(logs);
    /* Creating a mapping log to store the filename and filterused during the archival process*/
    const mappingLog = new MappingLog();
    mappingLog.filterUsed = customFilter;
    mappingLog.fileName = uploadKey;
    await this.mappingLogRepository.create(mappingLog);
    await this.auditLogRepository.deleteAll({
      id: {inq: logs.map(log => log.id!)},
    });

    output.numberOfEntriesArchived += logs.length;
    output.key = output.key || uploadKey;
    output.keys?.push(uploadKey);
  }

  private _archiveBatchSize(): number {
    const size = this.auditConfig?.archiveBatchSize;
    return size && Number.isInteger(size) && size > 0
      ? Math.min(size, MAX_ARCHIVE_BATCH_SIZE)
      : DEFAULT_ARCHIVE_BATCH_SIZE;
  }

  @authenticate(STRATEGY.BEARER)
  @authorize({
    permissions: [PermissionKey.ExportLogs, PermissionKey.ExportAuditNum],
  })
  @get(`${basePath}/export`, {
    security: OPERATION_SECURITY_SPEC,
    responses: {
      [STATUS_CODE.OK]: {
        description:
          'Responds with jobId if includeArchiveLogs  is true or the success message otherwise.',
        content: {
          [CONTENT_TYPE.JSON]: {
            schema: {
              type: 'object',
              properties: {
                jobId: {type: 'string'},
                message: {type: 'string'},
              },
            },
          },
        },
      },
    },
  })
  async export(
    @param.query.boolean('includeArchivedLogs')
    includeArchivedLogs: boolean,
    @param.filter(AuditLog) filter?: Filter<AuditLog>,
  ): Promise<ExportResponse> {
    if (includeArchivedLogs) {
      const job = await this.jobRepository.create({
        filterUsed: filter,
        status: FileStatusKey.PENDING,
        operation: OperationKey.EXPORT,
      });
      // eslint-disable-next-line @typescript-eslint/no-floating-promises
      this.jobProcessingService.start(job.getId());

      return {jobId: job.getId()};
    } else {
      const result = await this.auditLogRepository.find(filter);
      if (result.length === 0) {
        return {message: 'No data to be exported'};
      }
      const customColumnData = await this.columnBuilderService(result);
      await this.auditLogExportService(customColumnData);
      return {message: 'Audit logs exported successfully.'};
    }
  }
}
