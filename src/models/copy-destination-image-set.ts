import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CopyDestinationImageSet = {
  /** The image set identifier for the destination image set. */
  imageSetId: string;
  /** The latest version identifier for the destination image set. */
  latestVersionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const copyDestinationImageSetSchema: Schema<CopyDestinationImageSet> =
  s.object<CopyDestinationImageSet>(
    {
      imageSetId: s.string(),
      latestVersionId: s.string(),
    },
    { additionalProperties: s.json() },
  );
