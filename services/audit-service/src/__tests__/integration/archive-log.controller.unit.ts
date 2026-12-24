import {createStubInstance, expect, sinon} from '@loopback/testlab';
import {archiveLogs} from '../sample-data/archive-log';

import {AnyObject, juggler} from '@loopback/repository';
import {AuthenticationBindings} from 'loopback4-authentication';
import {Action} from '@sourceloop/audit-log';
import {CustomFilter} from '../../models';
import {AuditLog} from '../../models/tenant-support';
import {MappingLogRepository} from '../../repositories';
import {DummyAuditServiceApplication} from '../fixtures/dummy-application';
import {
  auditLogRepository,
  getTestAuditController,
  givenEmptyTestDB,
  populateTestDB,
  testUser,
} from '../helpers/db.helper';
import {mappingLog} from '../sample-data/mapping-log';

const testFromDate = new Date('2023-05-06T09:35:07.826Z');
const testToDate = new Date('2023-05-10T09:35:07.826Z');

function productLog(id: string, entityId: string): AuditLog {
  return new AuditLog({
    id,
    action: Action.UPDATE_ONE,
    actedAt: new Date('2023-05-08T12:00:32.225Z'),
    actedOn: 'Product',
    actionKey: 'Product_logs',
    entityId,
    actor: 'testUser',
    tenantId: 'fac65aad-3f01-dd25-3ea0-ee6563fbe02b',
  });
}

describe('POST /audit-logs/archive', () => {
  let app: DummyAuditServiceApplication;
  beforeEach(async () => {
    app = new DummyAuditServiceApplication({
      rest: {
        port: 3001,
      },
    });
    const ds = new juggler.DataSource({
      name: 'AuditDB',
      connector: 'memory',
    });
    app.bind(AuthenticationBindings.CURRENT_USER).to(testUser);
    app.dataSource(ds);

    await app.boot();
    await app.start();
    await givenEmptyTestDB();
    await populateTestDB(app);
  });
  afterEach(async () => {
    await app.stop();
  });
  it('archive logs when  3 parameters are provided and deleted is false', async () => {
    const customFilter: CustomFilter = new CustomFilter({
      date: {
        fromDate: testFromDate,
        toDate: testToDate,
      },
      deleted: false,
      actedOn: 'Product',
    });

    const {auditLogController} = getTestAuditController(app);
    const mappingLogRepositoryStub = createStubInstance(MappingLogRepository);
    const mappingLogFetch = mappingLogRepositoryStub.stubs.create;
    mappingLogFetch.resolves(mappingLog);

    const controllerResult = await auditLogController.archive(customFilter);
    const actualResult = await auditLogRepository.find();

    const expectedIds = ['3', '4', '5', '6'];

    expect(actualResult).to.be.containDeep(expectedIds.map(id => ({id})));
    sinon.assert.match(controllerResult.numberOfEntriesArchived, 2);
    expect(
      actualResult.length + controllerResult.numberOfEntriesArchived,
    ).to.be.equal(archiveLogs.length);
  });
  it('archive logs when 3 parameters are provided and deleted is true', async () => {
    const customFilter: CustomFilter = new CustomFilter({
      date: {
        fromDate: testFromDate,
        toDate: testToDate,
      },
      deleted: true,
      actedOn: 'Product',
    });
    const {auditLogController} = getTestAuditController(app);
    const mappingLogRepositoryStub = createStubInstance(MappingLogRepository);
    const mappingLogFetch = mappingLogRepositoryStub.stubs.create;
    mappingLogFetch.resolves(mappingLog);

    const controllerResult = await auditLogController.archive(customFilter);
    const actualResult = await auditLogRepository.find();
    const expectedIds = ['3', '6'];

    expect(actualResult).to.be.containDeep(expectedIds.map(id => ({id})));
    expect(
      actualResult.length + controllerResult.numberOfEntriesArchived,
    ).to.be.equal(archiveLogs.length);
  });
  it('archive logs when date parameter is not provided and deleted is true', async () => {
    const customFilter: CustomFilter = new CustomFilter({
      deleted: true,
      actedOn: 'Product',
    });
    const {auditLogController} = getTestAuditController(app);
    const mappingLogRepositoryStub = createStubInstance(MappingLogRepository);
    const mappingLogFetch = mappingLogRepositoryStub.stubs.create;
    mappingLogFetch.resolves(mappingLog);

    const controllerResult = await auditLogController.archive(customFilter);
    const actualResult = await auditLogRepository.find();
    const expectedIds = ['3', '6'];

    expect(actualResult).to.be.containDeep(expectedIds.map(id => ({id})));
    expect(
      actualResult.length + controllerResult.numberOfEntriesArchived,
    ).to.be.equal(archiveLogs.length);
  });
  it('archive logs when deleted parameter is not provided', async () => {
    const customFilter: CustomFilter = new CustomFilter({
      date: {
        fromDate: testFromDate,
        toDate: testToDate,
      },
      actedOn: 'Product',
    });
    const {auditLogController} = getTestAuditController(app);
    const mappingLogRepositoryStub = createStubInstance(MappingLogRepository);
    const mappingLogFetch = mappingLogRepositoryStub.stubs.create;
    mappingLogFetch.resolves(mappingLog);

    const controllerResult = await auditLogController.archive(customFilter);
    const actualResult = await auditLogRepository.find();
    const expectedIds = ['3', '5', '6'];

    expect(actualResult).to.be.containDeep(expectedIds.map(id => ({id})));
    expect(
      actualResult.length + controllerResult.numberOfEntriesArchived,
    ).to.be.equal(archiveLogs.length);
  });
  it('archive logs when actedOn parameter is not provided and deleted is false', async () => {
    const customFilter: CustomFilter = new CustomFilter({
      date: {
        fromDate: testFromDate,
        toDate: testToDate,
      },
      deleted: false,
    });

    const {auditLogController} = getTestAuditController(app);
    const mappingLogRepositoryStub = createStubInstance(MappingLogRepository);
    const mappingLogFetch = mappingLogRepositoryStub.stubs.create;
    mappingLogFetch.resolves(mappingLog);

    const controllerResult = await auditLogController.archive(customFilter);
    const actualResult = await auditLogRepository.find();
    const expectedIds = ['3', '4', '5'];

    expect(actualResult).to.be.containDeep(expectedIds.map(id => ({id})));
    expect(
      actualResult.length + controllerResult.numberOfEntriesArchived,
    ).to.be.equal(archiveLogs.length);
  });
  it('archive logs when actedOn parameter is not provided and deleted is true', async () => {
    const customFilter: CustomFilter = new CustomFilter({
      date: {
        fromDate: testFromDate,
        toDate: testToDate,
      },
      deleted: true,
    });
    const {auditLogController} = getTestAuditController(app);
    const mappingLogRepositoryStub = createStubInstance(MappingLogRepository);
    const mappingLogFetch = mappingLogRepositoryStub.stubs.create;
    mappingLogFetch.resolves(mappingLog);

    const controllerResult = await auditLogController.archive(customFilter);
    const actualResult = await auditLogRepository.find();
    const expectedIds = ['3', '6'];

    expect(actualResult).to.be.containDeep(expectedIds.map(id => ({id})));
    expect(
      actualResult.length + controllerResult.numberOfEntriesArchived,
    ).to.be.equal(archiveLogs.length);
  });
  it('archive logs when only date parameter is provided', async () => {
    const customFilter: CustomFilter = new CustomFilter({
      date: {
        fromDate: testFromDate,
        toDate: testToDate,
      },
    });
    const {auditLogController} = getTestAuditController(app);
    const mappingLogRepositoryStub = createStubInstance(MappingLogRepository);
    const mappingLogFetch = mappingLogRepositoryStub.stubs.create;
    mappingLogFetch.resolves(mappingLog);

    const controllerResult = await auditLogController.archive(customFilter);
    const actualResult = await auditLogRepository.find();
    const expectedIds = ['3', '5'];

    expect(actualResult).to.be.containDeep(expectedIds.map(id => ({id})));
    expect(
      actualResult.length + controllerResult.numberOfEntriesArchived,
    ).to.be.equal(archiveLogs.length);
  });
  it('archive logs when none of the parameter is provided', async () => {
    const customFilter: CustomFilter = new CustomFilter({});
    const {auditLogController} = getTestAuditController(app);
    const mappingLogRepositoryStub = createStubInstance(MappingLogRepository);
    const mappingLogFetch = mappingLogRepositoryStub.stubs.create;
    mappingLogFetch.resolves(mappingLog);

    const controllerResult = await auditLogController.archive(customFilter);
    const actualResult = await auditLogRepository.find();
    expect(
      actualResult.length + controllerResult.numberOfEntriesArchived,
    ).to.be.equal(archiveLogs.length);
  });
  it('archive logs when actedOnList parameter is provided', async () => {
    const customFilter: CustomFilter = new CustomFilter({
      actedOnList: ['Product'],
    });
    const {auditLogController} = getTestAuditController(app);
    const mappingLogRepositoryStub = createStubInstance(MappingLogRepository);
    const mappingLogFetch = mappingLogRepositoryStub.stubs.create;
    mappingLogFetch.resolves(mappingLog);

    const controllerResult = await auditLogController.archive(customFilter);
    const actualResult = await auditLogRepository.find();
    const expectedIds = ['6'];

    expect(actualResult).to.be.containDeep(expectedIds.map(id => ({id})));
    expect(
      actualResult.length + controllerResult.numberOfEntriesArchived,
    ).to.be.equal(archiveLogs.length);
  });
  it('archive logs when actedOnList parameter is provided and deleted is true', async () => {
    const customFilter: CustomFilter = new CustomFilter({
      actedOnList: ['Product'],
      deleted: true,
    });
    const {auditLogController} = getTestAuditController(app);
    const mappingLogRepositoryStub = createStubInstance(MappingLogRepository);
    const mappingLogFetch = mappingLogRepositoryStub.stubs.create;
    mappingLogFetch.resolves(mappingLog);

    const controllerResult = await auditLogController.archive(customFilter);
    const actualResult = await auditLogRepository.find();
    const expectedIds = ['3', '6'];

    expect(actualResult).to.be.containDeep(expectedIds.map(id => ({id})));
    expect(
      actualResult.length + controllerResult.numberOfEntriesArchived,
    ).to.be.equal(archiveLogs.length);
  });
  it('archive logs when actionGroupList parameter is provided', async () => {
    const customFilter: CustomFilter = new CustomFilter({
      actionGroupList: ['Product_group'],
    });
    const {auditLogController} = getTestAuditController(app);
    const mappingLogRepositoryStub = createStubInstance(MappingLogRepository);
    const mappingLogFetch = mappingLogRepositoryStub.stubs.create;
    mappingLogFetch.resolves(mappingLog);

    const controllerResult = await auditLogController.archive(customFilter);
    const actualResult = await auditLogRepository.find();
    expect(
      actualResult.length + controllerResult.numberOfEntriesArchived,
    ).to.be.equal(archiveLogs.length);
  });

  it('does not delete logs that were added while the archive was running', async () => {
    const customFilter: CustomFilter = new CustomFilter({actedOn: 'Product'});
    const {auditLogController} = getTestAuditController(app);
    auditLogController.exportToCsv = async () => {
      // a new log that matches the filter arrives during the upload
      await auditLogRepository.create(productLog('late-log', 'late-entity'));
      return 'demoResponse';
    };

    const controllerResult = await auditLogController.archive(customFilter);
    const remaining = await auditLogRepository.find();

    expect(remaining.map(log => log.id)).to.containEql('late-log');
    expect(
      remaining.length + controllerResult.numberOfEntriesArchived,
    ).to.equal(archiveLogs.length + 1);
  });

  it('archives each log once with a bounded number of queries when deleted is true', async () => {
    const sharedEntityLogs = Array.from({length: 50}, (_, i) =>
      productLog(`bulk-${i}`, 'bulk-entity'),
    );
    await auditLogRepository.createAll(sharedEntityLogs);
    const customFilter: CustomFilter = new CustomFilter({
      actedOn: 'Product',
      deleted: true,
    });
    const {auditLogController} = getTestAuditController(app);
    let exported: AnyObject[] = [];
    auditLogController.exportToCsv = async logs => {
      exported = logs;
      return 'demoResponse';
    };
    const findSpy = sinon.spy(auditLogRepository, 'find');

    try {
      const controllerResult = await auditLogController.archive(customFilter);
      // one query for the selected logs and one for the history of their entities
      sinon.assert.callCount(findSpy, 2);
      const remaining = await auditLogRepository.find();

      const exportedIds = exported.map(log => log.id);
      expect(new Set(exportedIds).size).to.equal(exportedIds.length);
      expect(exportedIds).to.containDeep(sharedEntityLogs.map(log => log.id));
      expect(controllerResult.numberOfEntriesArchived).to.equal(
        exportedIds.length,
      );
      expect(remaining.map(log => log.id)).to.containDeep(['3', '6']);
      expect(
        remaining.length + controllerResult.numberOfEntriesArchived,
      ).to.equal(archiveLogs.length + sharedEntityLogs.length);
    } finally {
      findSpy.restore();
    }
  });

  describe('in batches', () => {
    const batchSize = 10;
    const bulkLogs = (count: number, logsPerEntity: number) =>
      Array.from({length: count}, (_, i) => {
        const log = productLog(
          `bulk-${String(i).padStart(3, '0')}`,
          `bulk-${Math.floor(i / logsPerEntity)}`,
        );
        // the first log of each entity is its delete log, the rest is history
        log.after = (i % logsPerEntity === 0
          ? '{"deleted":true}'
          : '{"deleted":false}') as unknown as AuditLog['after'];
        return log;
      });
    const bulkFilter = (deleted?: boolean) =>
      new CustomFilter({actedOn: 'Bulk', deleted});

    async function setup(count: number, logsPerEntity: number) {
      const logs = bulkLogs(count, logsPerEntity);
      logs.forEach(log => (log.actedOn = 'Bulk'));
      await auditLogRepository.createAll(logs);
      const test = getTestAuditController(app, {archiveBatchSize: batchSize});
      const files: string[][] = [];
      const failAt = {file: -1};
      test.auditLogController.exportToCsv = async exported => {
        if (files.length === failAt.file) throw new Error('upload failed');
        files.push(exported.map(log => log.id!));
        return `file-${files.length}`;
      };
      const ids = logs.map(log => log.id!);
      return {...test, files, failAt, ids};
    }

    for (const deleted of [undefined, true]) {
      it(`uploads every log once in files of limited size when deleted is ${deleted}`, async () => {
        const {auditLogController, mappingLogRepository, files, ids} =
          await setup(95, 7);
        const mappingsBefore = (await mappingLogRepository.count()).count;

        const result = await auditLogController.archive(bulkFilter(deleted));

        expect(Math.max(...files.map(f => f.length))).to.be.belowOrEqual(
          batchSize,
        );
        expect(files.flat().sort((a, b) => a.localeCompare(b))).to.deepEqual(
          ids,
        );
        expect(result.numberOfEntriesArchived).to.equal(ids.length);
        expect(result.keys).to.have.length(files.length);
        expect(result.key).to.equal('file-1');
        expect((await mappingLogRepository.count()).count).to.equal(
          mappingsBefore + files.length,
        );
        expect(await auditLogRepository.find()).to.have.length(
          archiveLogs.length,
        );
      });

      it(`keeps finished batches and completes on retry when an upload fails and deleted is ${deleted}`, async () => {
        const {auditLogController, files, failAt, ids} = await setup(95, 7);
        failAt.file = 3;

        await expect(
          auditLogController.archive(bulkFilter(deleted)),
        ).to.be.rejectedWith('upload failed');
        const left = (await auditLogRepository.find()).map(log => log.id!);
        expect(left.filter(id => ids.includes(id)).length).to.equal(
          ids.length - files.flat().length,
        );

        failAt.file = -1;
        await auditLogController.archive(bulkFilter(deleted));
        expect(files.flat().sort((a, b) => a.localeCompare(b))).to.deepEqual(
          ids,
        );
      });
    }
  });
});
