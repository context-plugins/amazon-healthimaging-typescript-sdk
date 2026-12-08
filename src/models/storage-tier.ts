import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The storage tier of the image set. */
export const StorageTier = {
  FrequentAccess: "FREQUENT_ACCESS",
  ArchiveInstantAccess: "ARCHIVE_INSTANT_ACCESS",
} as const;
export type StorageTier = (typeof StorageTier)[keyof typeof StorageTier] | (string & {});

export const storageTierSchema: EnumSchema<StorageTier> = s.enumOf<StorageTier>(StorageTier);
