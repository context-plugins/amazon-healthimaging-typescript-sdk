import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dicomUpdatesSchema, type DicomUpdates } from "./dicom-updates.js";

/** Exactly one member is set. */
export type MetadataUpdates = {
  dicomUpdates?: DicomUpdates;
  /**
   * Specifies the previous image set version ID to revert the current image set back to. You must
   * provide either revertToVersionId or DICOMUpdates in your request. A ValidationException error
   * is thrown if both parameters are provided at the same time.
   */
  revertToVersionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataUpdatesSchema: Schema<MetadataUpdates> = s.object<MetadataUpdates>(
  {
    dicomUpdates: s.optional(s.lazy(() => dicomUpdatesSchema)),
    revertToVersionId: s.optional(s.string()),
    _keysMap: {
      dicomUpdates: "DICOMUpdates",
    },
  },
  { additionalProperties: s.json() },
);
