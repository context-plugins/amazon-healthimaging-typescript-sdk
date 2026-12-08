import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetadataCopies = {
  /**
   * The JSON string used to specify a subset of SOP Instances to copy from source to destination
   * image set.
   */
  copiableAttributes: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataCopiesSchema: Schema<MetadataCopies> = s.object<MetadataCopies>(
  {
    copiableAttributes: s.string(),
  },
  { additionalProperties: s.json() },
);
