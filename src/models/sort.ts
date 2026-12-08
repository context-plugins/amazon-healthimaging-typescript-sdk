import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sortFieldSchema, type SortField } from "./sort-field.js";
import { sortOrderSchema, type SortOrder } from "./sort-order.js";

export type Sort = {
  /** The sort order for search criteria. */
  sortOrder: SortOrder;
  /** The sort field for search criteria. */
  sortField: SortField;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sortSchema: Schema<Sort> = s.object<Sort>(
  {
    sortOrder: sortOrderSchema,
    sortField: sortFieldSchema,
  },
  { additionalProperties: s.json() },
);
