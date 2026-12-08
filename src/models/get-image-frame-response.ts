import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetImageFrameResponse = {
  /** The blob containing the aggregated image frame information. */
  imageFrameBlob: string;
  /**
   * The format in which the image frame information is returned to the customer. Default is
   * application/octet-stream. If the stored transfer syntax is 1.2.840.10008.1.2.1, the returned
   * contentType is application/octet-stream. If the stored transfer syntax is
   * 1.2.840.10008.1.2.4.50, the returned contentType is image/jpeg. If the stored transfer syntax
   * is 1.2.840.10008.1.2.4.91, the returned contentType is image/j2c. If the stored transfer syntax
   * is MPEG2, 1.2.840.10008.1.2.4.100, 1.2.840.10008.1.2.4.100.1, 1.2.840.10008.1.2.4.101, or
   * 1.2.840.10008.1.2.4.101.1, the returned contentType is video/mpeg
   */
  contentType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getImageFrameResponseSchema: Schema<GetImageFrameResponse> = s.object<GetImageFrameResponse>(
  {
    imageFrameBlob: s.string(),
    contentType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
