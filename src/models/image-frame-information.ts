import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImageFrameInformation = {
  /** The image frame (pixel data) identifier. */
  imageFrameId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageFrameInformationSchema: Schema<ImageFrameInformation> = s.object<ImageFrameInformation>(
  {
    imageFrameId: s.string(),
  },
  { additionalProperties: s.json() },
);
