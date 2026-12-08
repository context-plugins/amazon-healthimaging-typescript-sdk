import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  imageSetStateVariantEsibldSchema,
  type ImageSetStateVariantEsibld,
} from "./image-set-state-variant-esibld.js";
import {
  imageSetWorkflowStatusVariantYxjkpuSchema,
  type ImageSetWorkflowStatusVariantYxjkpu,
} from "./image-set-workflow-status-variant-yxjkpu.js";
import { overridesSchema, type Overrides } from "./overrides.js";
import { storageTierSchema, type StorageTier } from "./storage-tier.js";

export type GetImageSetResponse = {
  /** The data store identifier. */
  datastoreId: string;
  /** The image set identifier. */
  imageSetId: string;
  /** The image set version identifier. */
  versionId: string;
  /** The image set state. */
  imageSetState: ImageSetStateVariantEsibld;
  /** The image set workflow status. */
  imageSetWorkflowStatus?: ImageSetWorkflowStatusVariantYxjkpu;
  /** The timestamp when image set properties were created. */
  createdAt?: Date;
  /** The timestamp when image set properties were updated. */
  updatedAt?: Date;
  /** The timestamp when the image set properties were deleted. */
  deletedAt?: Date;
  /** The error message thrown if an image set action fails. */
  message?: string;
  /** The Amazon Resource Name (ARN) assigned to the image set. */
  imageSetArn?: string;
  overrides?: Overrides;
  /** The flag to determine whether the image set is primary or not. */
  isPrimary?: boolean;
  /** When the image set was last accessed. */
  lastAccessedAt?: Date;
  /** The storage tier of the image set. */
  storageTier?: StorageTier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getImageSetResponseSchema: Schema<GetImageSetResponse> = s.object<GetImageSetResponse>(
  {
    datastoreId: s.string(),
    imageSetId: s.string(),
    versionId: s.string(),
    imageSetState: imageSetStateVariantEsibldSchema,
    imageSetWorkflowStatus: s.optional(s.lazy(() => imageSetWorkflowStatusVariantYxjkpuSchema)),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    deletedAt: s.optional(s.dateTime()),
    message: s.optional(s.string()),
    imageSetArn: s.optional(s.string()),
    overrides: s.optional(s.lazy(() => overridesSchema)),
    isPrimary: s.optional(s.boolean()),
    lastAccessedAt: s.optional(s.dateTime()),
    storageTier: s.optional(s.lazy(() => storageTierSchema)),
  },
  { additionalProperties: s.json() },
);
