import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  imageSetsMetadataSummarySchema,
  type ImageSetsMetadataSummary,
} from "./image-sets-metadata-summary.js";
import { sortSchema, type Sort } from "./sort.js";

export type SearchImageSetsResponse = {
  /** The model containing the image set results. */
  imageSetsMetadataSummaries: ImageSetsMetadataSummary[];
  sort?: Sort;
  /** The token for pagination results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchImageSetsResponseSchema: Schema<SearchImageSetsResponse> =
  s.object<SearchImageSetsResponse>(
    {
      imageSetsMetadataSummaries: s.array(s.lazy(() => imageSetsMetadataSummarySchema)),
      sort: s.optional(s.lazy(() => sortSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
