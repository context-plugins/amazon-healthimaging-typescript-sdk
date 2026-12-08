import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datastoreSummarySchema, type DatastoreSummary } from "./datastore-summary.js";

export type ListDatastoresResponse = {
  /** The list of summaries of data stores. */
  datastoreSummaries?: DatastoreSummary[];
  /** The pagination token used to retrieve the list of data stores on the next page. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDatastoresResponseSchema: Schema<ListDatastoresResponse> = s.object<ListDatastoresResponse>(
  {
    datastoreSummaries: s.optional(s.array(s.lazy(() => datastoreSummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
