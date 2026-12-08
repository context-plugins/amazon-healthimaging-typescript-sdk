import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metadataCopiesSchema, type MetadataCopies } from "./metadata-copies.js";

export type CopySourceImageSetInformation = {
  /** The latest version identifier for the source image set. */
  latestVersionId: string;
  dicomCopies?: MetadataCopies;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const copySourceImageSetInformationSchema: Schema<CopySourceImageSetInformation> =
  s.object<CopySourceImageSetInformation>(
    {
      latestVersionId: s.string(),
      dicomCopies: s.optional(s.lazy(() => metadataCopiesSchema)),
      _keysMap: {
        dicomCopies: "DICOMCopies",
      },
    },
    { additionalProperties: s.json() },
  );
