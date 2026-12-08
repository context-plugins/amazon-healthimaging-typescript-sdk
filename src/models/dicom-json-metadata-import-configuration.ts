import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dicomMetadataMappingSchema, type DicomMetadataMapping } from "./dicom-metadata-mapping.js";

export type DicomJsonMetadataImportConfiguration = {
  /** Maps DCM files to their metadata. */
  dicomMetadataMappings: DicomMetadataMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dicomJsonMetadataImportConfigurationSchema: Schema<DicomJsonMetadataImportConfiguration> =
  s.object<DicomJsonMetadataImportConfiguration>(
    {
      dicomMetadataMappings: s.array(s.lazy(() => dicomMetadataMappingSchema)),
    },
    { additionalProperties: s.json() },
  );
