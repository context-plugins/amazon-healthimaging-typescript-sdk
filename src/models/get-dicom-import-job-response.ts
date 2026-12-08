import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dicomImportJobPropertiesSchema,
  type DicomImportJobProperties,
} from "./dicom-import-job-properties.js";

export type GetDicomImportJobResponse = {
  jobProperties: DicomImportJobProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDicomImportJobResponseSchema: Schema<GetDicomImportJobResponse> =
  s.object<GetDicomImportJobResponse>(
    {
      jobProperties: dicomImportJobPropertiesSchema,
    },
    { additionalProperties: s.json() },
  );
