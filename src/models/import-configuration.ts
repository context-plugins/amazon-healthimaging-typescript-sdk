import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dicomJsonMetadataImportConfigurationSchema,
  type DicomJsonMetadataImportConfiguration,
} from "./dicom-json-metadata-import-configuration.js";

/** Exactly one member is set. */
export type ImportConfiguration = {
  dicomJsonMetadataImportConfiguration?: DicomJsonMetadataImportConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importConfigurationSchema: Schema<ImportConfiguration> = s.object<ImportConfiguration>(
  {
    dicomJsonMetadataImportConfiguration: s.optional(
      s.lazy(() => dicomJsonMetadataImportConfigurationSchema),
    ),
  },
  { additionalProperties: s.json() },
);
