import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobStatusSchema, type JobStatus } from "./job-status.js";

export type DicomImportJobSummary = {
  /** The import job identifier. */
  jobId: string;
  /** The import job name. */
  jobName: string;
  /** The filters for listing import jobs based on status. */
  jobStatus: JobStatus;
  /** The data store identifier. */
  datastoreId: string;
  /** The Amazon Resource Name (ARN) that grants permissions to access medical imaging resources. */
  dataAccessRoleArn?: string;
  /** The timestamp when an import job ended. */
  endedAt?: Date;
  /** The timestamp when an import job was submitted. */
  submittedAt?: Date;
  /** The error message thrown if an import job fails. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dicomImportJobSummarySchema: Schema<DicomImportJobSummary> = s.object<DicomImportJobSummary>(
  {
    jobId: s.string(),
    jobName: s.string(),
    jobStatus: jobStatusSchema,
    datastoreId: s.string(),
    dataAccessRoleArn: s.optional(s.string()),
    endedAt: s.optional(s.dateTime()),
    submittedAt: s.optional(s.dateTime()),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
