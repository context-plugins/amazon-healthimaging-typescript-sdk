import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The import job status. */
export const JobStatusAwsHealthImagingStartDicomImportJobApi = {
  Submitted: "SUBMITTED",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type JobStatusAwsHealthImagingStartDicomImportJobApi =
  | (typeof JobStatusAwsHealthImagingStartDicomImportJobApi)[keyof typeof JobStatusAwsHealthImagingStartDicomImportJobApi]
  | (string & {});

export const jobStatusAwsHealthImagingStartDicomImportJobApiSchema: EnumSchema<JobStatusAwsHealthImagingStartDicomImportJobApi> =
  s.enumOf<JobStatusAwsHealthImagingStartDicomImportJobApi>(JobStatusAwsHealthImagingStartDicomImportJobApi);
