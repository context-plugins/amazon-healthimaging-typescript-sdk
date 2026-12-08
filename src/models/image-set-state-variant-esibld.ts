import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The image set state. */
export const ImageSetStateVariantEsibld = {
  Active: "ACTIVE",
  Locked: "LOCKED",
  Deleted: "DELETED",
} as const;
export type ImageSetStateVariantEsibld =
  | (typeof ImageSetStateVariantEsibld)[keyof typeof ImageSetStateVariantEsibld]
  | (string & {});

export const imageSetStateVariantEsibldSchema: EnumSchema<ImageSetStateVariantEsibld> =
  s.enumOf<ImageSetStateVariantEsibld>(ImageSetStateVariantEsibld);
