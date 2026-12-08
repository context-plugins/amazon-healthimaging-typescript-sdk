import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importConfigurationSchema, type ImportConfiguration } from "./import-configuration.js";

export type StartDicomImportJobDatastoreRequest = {
  /** The import job name. */
  jobName?: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role that grants permission to access medical imaging
   * resources.
   */
  dataAccessRoleArn: string;
  /** A unique identifier for API idempotency. */
  clientToken: string;
  /** The input prefix path for the S3 bucket that contains the DICOM files to be imported. */
  inputS3Uri: string;
  /** The output prefix of the S3 bucket to upload the results of the DICOM import job. */
  outputS3Uri: string;
  /** The account ID of the source S3 bucket owner. */
  inputOwnerAccountId?: string;
  /** Exactly one member is set. */
  importConfiguration?: ImportConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startDicomImportJobDatastoreRequestSchema: Schema<StartDicomImportJobDatastoreRequest> =
  s.object<StartDicomImportJobDatastoreRequest>(
    {
      jobName: s.optional(s.string()),
      dataAccessRoleArn: s.string(),
      clientToken: s.string(),
      inputS3Uri: s.string(),
      outputS3Uri: s.string(),
      inputOwnerAccountId: s.optional(s.string()),
      importConfiguration: s.optional(s.lazy(() => importConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
