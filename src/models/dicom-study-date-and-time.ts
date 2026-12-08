import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DicomStudyDateAndTime = {
  /** The DICOM study date provided in yyMMdd format. */
  dicomStudyDate: string;
  /** The DICOM study time provided in HHmmss.FFFFFF format. */
  dicomStudyTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dicomStudyDateAndTimeSchema: Schema<DicomStudyDateAndTime> = s.object<DicomStudyDateAndTime>(
  {
    dicomStudyDate: s.string(),
    dicomStudyTime: s.optional(s.string()),
    _keysMap: {
      dicomStudyDate: "DICOMStudyDate",
      dicomStudyTime: "DICOMStudyTime",
    },
  },
  { additionalProperties: s.json() },
);
