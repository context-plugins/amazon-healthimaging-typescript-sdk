import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageSetPropertiesSchema, type ImageSetProperties } from "./image-set-properties.js";

export type ListImageSetVersionsResponse = {
  /** Lists all properties associated with an image set. */
  imageSetPropertiesList: ImageSetProperties[];
  /** The pagination token used to retrieve the list of image set versions on the next page. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImageSetVersionsResponseSchema: Schema<ListImageSetVersionsResponse> =
  s.object<ListImageSetVersionsResponse>(
    {
      imageSetPropertiesList: s.array(s.lazy(() => imageSetPropertiesSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
