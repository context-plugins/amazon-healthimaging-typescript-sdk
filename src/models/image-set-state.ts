import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The image set state of the destination image set properties. */
export const ImageSetState = {
  Active: "ACTIVE",
  Locked: "LOCKED",
  Deleted: "DELETED",
} as const;
export type ImageSetState = (typeof ImageSetState)[keyof typeof ImageSetState] | (string & {});

export const imageSetStateSchema: EnumSchema<ImageSetState> = s.enumOf<ImageSetState>(ImageSetState);
