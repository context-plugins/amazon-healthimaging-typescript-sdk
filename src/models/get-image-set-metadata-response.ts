import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetImageSetMetadataResponse = {
  /** The blob containing the aggregated metadata information for the image set. */
  imageSetMetadataBlob: string;
  /** The format in which the study metadata is returned to the customer. Default is text/plain. */
  contentType?: string;
  /** The compression format in which image set metadata attributes are returned. */
  contentEncoding?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getImageSetMetadataResponseSchema: Schema<GetImageSetMetadataResponse> =
  s.object<GetImageSetMetadataResponse>(
    {
      imageSetMetadataBlob: s.string(),
      contentType: s.optional(s.string()),
      contentEncoding: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
