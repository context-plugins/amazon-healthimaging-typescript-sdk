import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importConfigurationSchema, type ImportConfiguration } from "./import-configuration.js";
import { jobStatusSchema, type JobStatus } from "./job-status.js";

export type DicomImportJobProperties = {
  /** The import job identifier. */
  jobId: string;
  /** The import job name. */
  jobName: string;
  /** The filters for listing import jobs based on status. */
  jobStatus: JobStatus;
  /** The data store identifier. */
  datastoreId: string;
  /** The Amazon Resource Name (ARN) that grants permissions to access medical imaging resources. */
  dataAccessRoleArn: string;
  /** The timestamp for when the import job was ended. */
  endedAt?: Date;
  /** The timestamp for when the import job was submitted. */
  submittedAt?: Date;
  /** The input prefix path for the S3 bucket that contains the DICOM P10 files to be imported. */
  inputS3Uri: string;
  /** The output prefix of the S3 bucket to upload the results of the DICOM import job. */
  outputS3Uri: string;
  /** The error message thrown if an import job fails. */
  message?: string;
  /** Exactly one member is set. */
  importConfiguration?: ImportConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dicomImportJobPropertiesSchema: Schema<DicomImportJobProperties> =
  s.object<DicomImportJobProperties>(
    {
      jobId: s.string(),
      jobName: s.string(),
      jobStatus: jobStatusSchema,
      datastoreId: s.string(),
      dataAccessRoleArn: s.string(),
      endedAt: s.optional(s.dateTime()),
      submittedAt: s.optional(s.dateTime()),
      inputS3Uri: s.string(),
      outputS3Uri: s.string(),
      message: s.optional(s.string()),
      importConfiguration: s.optional(s.lazy(() => importConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
