import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dicomTagsSchema, type DicomTags } from "./dicom-tags.js";
import {
  storageTierImageSetsMetadataSummarySchema,
  type StorageTierImageSetsMetadataSummary,
} from "./storage-tier-image-sets-metadata-summary.js";

export type ImageSetsMetadataSummary = {
  /** The image set identifier. */
  imageSetId: string;
  /** The image set version. */
  version?: number;
  /**
   * The time an image set is created. Sample creation date is provided in 1985-04-12T23:20:50.52Z
   * format.
   */
  createdAt?: Date;
  /** The time an image set was last updated. */
  updatedAt?: Date;
  /** When the image set was last accessed. */
  lastAccessedAt?: Date;
  /** The image set's storage tier. */
  storageTier?: StorageTierImageSetsMetadataSummary;
  dicomTags?: DicomTags;
  /** The flag to determine whether the image set is primary or not. */
  isPrimary?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageSetsMetadataSummarySchema: Schema<ImageSetsMetadataSummary> =
  s.object<ImageSetsMetadataSummary>(
    {
      imageSetId: s.string(),
      version: s.optional(s.int()),
      createdAt: s.optional(s.dateTime()),
      updatedAt: s.optional(s.dateTime()),
      lastAccessedAt: s.optional(s.dateTime()),
      storageTier: s.optional(s.lazy(() => storageTierImageSetsMetadataSummarySchema)),
      dicomTags: s.optional(s.lazy(() => dicomTagsSchema)),
      isPrimary: s.optional(s.boolean()),
      _keysMap: {
        dicomTags: "DICOMTags",
      },
    },
    { additionalProperties: s.json() },
  );
