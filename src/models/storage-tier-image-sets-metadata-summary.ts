import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The image set's storage tier. */
export const StorageTierImageSetsMetadataSummary = {
  FrequentAccess: "FREQUENT_ACCESS",
  ArchiveInstantAccess: "ARCHIVE_INSTANT_ACCESS",
} as const;
export type StorageTierImageSetsMetadataSummary =
  | (typeof StorageTierImageSetsMetadataSummary)[keyof typeof StorageTierImageSetsMetadataSummary]
  | (string & {});

export const storageTierImageSetsMetadataSummarySchema: EnumSchema<StorageTierImageSetsMetadataSummary> =
  s.enumOf<StorageTierImageSetsMetadataSummary>(StorageTierImageSetsMetadataSummary);
