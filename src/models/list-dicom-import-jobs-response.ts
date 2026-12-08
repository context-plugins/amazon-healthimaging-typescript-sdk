import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dicomImportJobSummarySchema, type DicomImportJobSummary } from "./dicom-import-job-summary.js";

export type ListDicomImportJobsResponse = {
  /** A list of job summaries. */
  jobSummaries: DicomImportJobSummary[];
  /** The pagination token used to retrieve the list of import jobs on the next page. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDicomImportJobsResponseSchema: Schema<ListDicomImportJobsResponse> =
  s.object<ListDicomImportJobsResponse>(
    {
      jobSummaries: s.array(s.lazy(() => dicomImportJobSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
