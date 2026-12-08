import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  jobStatusAwsHealthImagingStartDicomImportJobApiSchema,
  type JobStatusAwsHealthImagingStartDicomImportJobApi,
} from "./job-status-aws-health-imaging-start-dicom-import-job-api.js";

export type StartDicomImportJobResponse = {
  /** The data store identifier. */
  datastoreId: string;
  /** The import job identifier. */
  jobId: string;
  /** The import job status. */
  jobStatus: JobStatusAwsHealthImagingStartDicomImportJobApi;
  /** The timestamp when the import job was submitted. */
  submittedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startDicomImportJobResponseSchema: Schema<StartDicomImportJobResponse> =
  s.object<StartDicomImportJobResponse>(
    {
      datastoreId: s.string(),
      jobId: s.string(),
      jobStatus: jobStatusAwsHealthImagingStartDicomImportJobApiSchema,
      submittedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
