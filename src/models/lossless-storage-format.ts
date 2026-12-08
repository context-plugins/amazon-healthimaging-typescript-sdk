import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The datastore's lossless storage format. */
export const LosslessStorageFormat = {
  Htj2K: "HTJ2K",
  Jpeg2000Lossless: "JPEG_2000_LOSSLESS",
} as const;
export type LosslessStorageFormat =
  | (typeof LosslessStorageFormat)[keyof typeof LosslessStorageFormat]
  | (string & {});

export const losslessStorageFormatSchema: EnumSchema<LosslessStorageFormat> =
  s.enumOf<LosslessStorageFormat>(LosslessStorageFormat);
