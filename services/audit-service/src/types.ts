// Copyright (c) 2023 Sourcefuse Technologies
//
// This software is released under the MIT License.
// https://opensource.org/licenses/MITimport {BindingTemplate, extensionFor} from '@loopback/core';
import {AnyObject, Filter} from '@loopback/repository';
import {IServiceConfig} from '@sourceloop/core';
import {AuditLog} from './models';

// sonarignore:start
export interface IAuditServiceConfig extends IServiceConfig {
  /**
   * Number of logs read, uploaded and deleted at a time while archiving.
   * Defaults to 1000, capped at 10000. Lower it if single logs are very large.
   */
  archiveBatchSize?: number;
}

export type QuerySelectedFilesFn = (
  fileName: string,
  filter: Filter<AuditLog>,
) => Promise<AuditLog[]>;

export type ExportToCsvFn = (selectedAuditLogs: AuditLog[]) => Promise<string>;

export type ExportHandlerFn = (fileBuffer: Buffer) => Promise<void>;
export type AuditLogExportFn = (data: AnyObject[]) => Promise<void>;
export type ColumnBuilderFn = (auditLogs: AuditLog[]) => Promise<AnyObject[]>;
export interface ArchiveOutput {
  message: string;
  numberOfEntriesArchived: number;
  /** First archived file */
  key: string;
  /** All archived files, one per batch */
  keys?: string[];
}
export interface ExportResponse {
  jobId?: string;
  message?: string;
}
// sonarignore:end

export {AuditDbSourceName as AuditSourceName} from '@sourceloop/audit-log';
