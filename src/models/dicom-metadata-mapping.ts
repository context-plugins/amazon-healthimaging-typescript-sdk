import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DicomMetadataMapping = {
  /** The Study Instance UID that identifies the study. */
  studyInstanceUid: string;
  /**
   * The Series Instance UID that identifies the series. This parameter is optional because the
   * mapping might be at the study level.
   */
  seriesInstanceUid?: string;
  /** The path to the JSON metadata file relative to inputS3Uri. */
  metadataFilePath: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dicomMetadataMappingSchema: Schema<DicomMetadataMapping> = s.object<DicomMetadataMapping>(
  {
    studyInstanceUid: s.string(),
    seriesInstanceUid: s.optional(s.string()),
    metadataFilePath: s.string(),
    _keysMap: {
      studyInstanceUid: "studyInstanceUID",
      seriesInstanceUid: "seriesInstanceUID",
    },
  },
  { additionalProperties: s.json() },
);
