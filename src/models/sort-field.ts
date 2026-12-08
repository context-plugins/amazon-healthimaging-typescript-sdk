import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The sort field for search criteria. */
export const SortField = {
  UpdatedAt: "updatedAt",
  CreatedAt: "createdAt",
  DicomStudyDateAndTime: "DICOMStudyDateAndTime",
} as const;
export type SortField = (typeof SortField)[keyof typeof SortField] | (string & {});

export const sortFieldSchema: EnumSchema<SortField> = s.enumOf<SortField>(SortField);
