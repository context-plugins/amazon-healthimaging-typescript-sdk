import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The lossless storage format for the datastore. */
export const LosslessStorageFormatDatastoreRequest = {
  Htj2K: "HTJ2K",
  Jpeg2000Lossless: "JPEG_2000_LOSSLESS",
} as const;
export type LosslessStorageFormatDatastoreRequest =
  | (typeof LosslessStorageFormatDatastoreRequest)[keyof typeof LosslessStorageFormatDatastoreRequest]
  | (string & {});

export const losslessStorageFormatDatastoreRequestSchema: EnumSchema<LosslessStorageFormatDatastoreRequest> =
  s.enumOf<LosslessStorageFormatDatastoreRequest>(LosslessStorageFormatDatastoreRequest);
