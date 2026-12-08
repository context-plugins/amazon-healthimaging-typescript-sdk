import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The image set state of the copied source image set. */
export const ImageSetStateCopySourceImageSetProperties = {
  Active: "ACTIVE",
  Locked: "LOCKED",
  Deleted: "DELETED",
} as const;
export type ImageSetStateCopySourceImageSetProperties =
  | (typeof ImageSetStateCopySourceImageSetProperties)[keyof typeof ImageSetStateCopySourceImageSetProperties]
  | (string & {});

export const imageSetStateCopySourceImageSetPropertiesSchema: EnumSchema<ImageSetStateCopySourceImageSetProperties> =
  s.enumOf<ImageSetStateCopySourceImageSetProperties>(ImageSetStateCopySourceImageSetProperties);
