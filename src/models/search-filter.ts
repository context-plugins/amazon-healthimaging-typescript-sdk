import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operatorSchema, type Operator } from "./operator.js";
import { searchByAttributeValueSchema, type SearchByAttributeValue } from "./search-by-attribute-value.js";

export type SearchFilter = {
  /** The search filter values. */
  values: SearchByAttributeValue[];
  /** The search filter operator for imageSetDateTime. */
  operator: Operator;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchFilterSchema: Schema<SearchFilter> = s.object<SearchFilter>(
  {
    values: s.array(s.lazy(() => searchByAttributeValueSchema)),
    operator: operatorSchema,
  },
  { additionalProperties: s.json() },
);
