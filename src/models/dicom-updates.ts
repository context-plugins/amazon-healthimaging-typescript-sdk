import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DicomUpdates = {
  /** The DICOM tags to be removed from ImageSetMetadata. */
  removableAttributes?: string;
  /** The DICOM tags that need to be updated in ImageSetMetadata. */
  updatableAttributes?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dicomUpdatesSchema: Schema<DicomUpdates> = s.object<DicomUpdates>(
  {
    removableAttributes: s.optional(s.string()),
    updatableAttributes: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
