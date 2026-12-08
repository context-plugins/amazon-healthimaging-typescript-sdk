import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Overrides = {
  /**
   * Providing this parameter will force completion of the CopyImageSet and UpdateImageSetMetadata
   * actions, even if metadata is inconsistent at the Patient, Study, and/or Series levels.
   */
  forced?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const overridesSchema: Schema<Overrides> = s.object<Overrides>(
  {
    forced: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
