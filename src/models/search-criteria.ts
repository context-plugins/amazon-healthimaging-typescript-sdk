import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { searchFilterSchema, type SearchFilter } from "./search-filter.js";
import { sortSchema, type Sort } from "./sort.js";

export type SearchCriteria = {
  /** The filters for the search criteria. */
  filters?: SearchFilter[];
  sort?: Sort;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchCriteriaSchema: Schema<SearchCriteria> = s.object<SearchCriteria>(
  {
    filters: s.optional(s.array(s.lazy(() => searchFilterSchema))),
    sort: s.optional(s.lazy(() => sortSchema)),
  },
  { additionalProperties: s.json() },
);
