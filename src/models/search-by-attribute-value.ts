import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dicomStudyDateAndTimeSchema, type DicomStudyDateAndTime } from "./dicom-study-date-and-time.js";

/** Exactly one member is set. */
export type SearchByAttributeValue = {
  /** The patient ID input for search. */
  dicomPatientId?: string;
  /** The DICOM accession number for search. */
  dicomAccessionNumber?: string;
  /** The DICOM study ID for search. */
  dicomStudyId?: string;
  /** The DICOM study instance UID for search. */
  dicomStudyInstanceUid?: string;
  /** The Series Instance UID input for search. */
  dicomSeriesInstanceUid?: string;
  /** The created at time of the image set provided for search. */
  createdAt?: Date;
  /** The timestamp input for search. */
  updatedAt?: Date;
  dicomStudyDateAndTime?: DicomStudyDateAndTime;
  /** The primary image set flag provided for search. */
  isPrimary?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchByAttributeValueSchema: Schema<SearchByAttributeValue> = s.object<SearchByAttributeValue>(
  {
    dicomPatientId: s.optional(s.string()),
    dicomAccessionNumber: s.optional(s.string()),
    dicomStudyId: s.optional(s.string()),
    dicomStudyInstanceUid: s.optional(s.string()),
    dicomSeriesInstanceUid: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    dicomStudyDateAndTime: s.optional(s.lazy(() => dicomStudyDateAndTimeSchema)),
    isPrimary: s.optional(s.boolean()),
    _keysMap: {
      dicomPatientId: "DICOMPatientId",
      dicomAccessionNumber: "DICOMAccessionNumber",
      dicomStudyId: "DICOMStudyId",
      dicomStudyInstanceUid: "DICOMStudyInstanceUID",
      dicomSeriesInstanceUid: "DICOMSeriesInstanceUID",
      dicomStudyDateAndTime: "DICOMStudyDateAndTime",
    },
  },
  { additionalProperties: s.json() },
);
