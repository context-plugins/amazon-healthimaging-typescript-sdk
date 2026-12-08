import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const JobStatusListDicomImportJobs = {
  Submitted: "SUBMITTED",
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type JobStatusListDicomImportJobs =
  | (typeof JobStatusListDicomImportJobs)[keyof typeof JobStatusListDicomImportJobs]
  | (string & {});

export const jobStatusListDicomImportJobsSchema: EnumSchema<JobStatusListDicomImportJobs> =
  s.enumOf<JobStatusListDicomImportJobs>(JobStatusListDicomImportJobs);
