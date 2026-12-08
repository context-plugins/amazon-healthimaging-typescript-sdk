import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { copyDestinationImageSetSchema, type CopyDestinationImageSet } from "./copy-destination-image-set.js";
import {
  copySourceImageSetInformationSchema,
  type CopySourceImageSetInformation,
} from "./copy-source-image-set-information.js";

export type CopyImageSetInformation = {
  sourceImageSet: CopySourceImageSetInformation;
  destinationImageSet?: CopyDestinationImageSet;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const copyImageSetInformationSchema: Schema<CopyImageSetInformation> =
  s.object<CopyImageSetInformation>(
    {
      sourceImageSet: copySourceImageSetInformationSchema,
      destinationImageSet: s.optional(s.lazy(() => copyDestinationImageSetSchema)),
    },
    { additionalProperties: s.json() },
  );
