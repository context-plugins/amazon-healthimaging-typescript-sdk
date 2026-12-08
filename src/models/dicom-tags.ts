import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DicomTags = {
  /** The unique identifier for a patient in a DICOM Study. */
  dicomPatientId?: string;
  /** The patient name. */
  dicomPatientName?: string;
  /** The patient birth date. */
  dicomPatientBirthDate?: string;
  /** The patient sex. */
  dicomPatientSex?: string;
  /** The DICOM provided identifier for the Study Instance UID. */
  dicomStudyInstanceUid?: string;
  /** The DICOM provided identifier for the Study ID. */
  dicomStudyId?: string;
  /** The DICOM provided Study Description. */
  dicomStudyDescription?: string;
  /** The total number of series in the DICOM study. */
  dicomNumberOfStudyRelatedSeries?: number;
  /** The total number of instances in the DICOM study. */
  dicomNumberOfStudyRelatedInstances?: number;
  /** The accession number for the DICOM study. */
  dicomAccessionNumber?: string;
  /** The DICOM provided identifier for the Series Instance UID. */
  dicomSeriesInstanceUid?: string;
  /** The DICOM provided identifier for the series Modality. */
  dicomSeriesModality?: string;
  /** The DICOM provided identifier for the series Body Part Examined. */
  dicomSeriesBodyPart?: string;
  /** The DICOM provided identifier for the Series Number. */
  dicomSeriesNumber?: number;
  /** The study date. */
  dicomStudyDate?: string;
  /** The study time. */
  dicomStudyTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dicomTagsSchema: Schema<DicomTags> = s.object<DicomTags>(
  {
    dicomPatientId: s.optional(s.string()),
    dicomPatientName: s.optional(s.string()),
    dicomPatientBirthDate: s.optional(s.string()),
    dicomPatientSex: s.optional(s.string()),
    dicomStudyInstanceUid: s.optional(s.string()),
    dicomStudyId: s.optional(s.string()),
    dicomStudyDescription: s.optional(s.string()),
    dicomNumberOfStudyRelatedSeries: s.optional(s.int()),
    dicomNumberOfStudyRelatedInstances: s.optional(s.int()),
    dicomAccessionNumber: s.optional(s.string()),
    dicomSeriesInstanceUid: s.optional(s.string()),
    dicomSeriesModality: s.optional(s.string()),
    dicomSeriesBodyPart: s.optional(s.string()),
    dicomSeriesNumber: s.optional(s.int()),
    dicomStudyDate: s.optional(s.string()),
    dicomStudyTime: s.optional(s.string()),
    _keysMap: {
      dicomPatientId: "DICOMPatientId",
      dicomPatientName: "DICOMPatientName",
      dicomPatientBirthDate: "DICOMPatientBirthDate",
      dicomPatientSex: "DICOMPatientSex",
      dicomStudyInstanceUid: "DICOMStudyInstanceUID",
      dicomStudyId: "DICOMStudyId",
      dicomStudyDescription: "DICOMStudyDescription",
      dicomNumberOfStudyRelatedSeries: "DICOMNumberOfStudyRelatedSeries",
      dicomNumberOfStudyRelatedInstances: "DICOMNumberOfStudyRelatedInstances",
      dicomAccessionNumber: "DICOMAccessionNumber",
      dicomSeriesInstanceUid: "DICOMSeriesInstanceUID",
      dicomSeriesModality: "DICOMSeriesModality",
      dicomSeriesBodyPart: "DICOMSeriesBodyPart",
      dicomSeriesNumber: "DICOMSeriesNumber",
      dicomStudyDate: "DICOMStudyDate",
      dicomStudyTime: "DICOMStudyTime",
    },
  },
  { additionalProperties: s.json() },
);
