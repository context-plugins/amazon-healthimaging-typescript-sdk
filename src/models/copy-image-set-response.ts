import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  copyDestinationImageSetPropertiesSchema,
  type CopyDestinationImageSetProperties,
} from "./copy-destination-image-set-properties.js";
import {
  copySourceImageSetPropertiesSchema,
  type CopySourceImageSetProperties,
} from "./copy-source-image-set-properties.js";

export type CopyImageSetResponse = {
  /** The data store identifier. */
  datastoreId: string;
  sourceImageSetProperties: CopySourceImageSetProperties;
  destinationImageSetProperties: CopyDestinationImageSetProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const copyImageSetResponseSchema: Schema<CopyImageSetResponse> = s.object<CopyImageSetResponse>(
  {
    datastoreId: s.string(),
    sourceImageSetProperties: copySourceImageSetPropertiesSchema,
    destinationImageSetProperties: copyDestinationImageSetPropertiesSchema,
  },
  { additionalProperties: s.json() },
);
