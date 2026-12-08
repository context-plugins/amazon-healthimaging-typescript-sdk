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

export type ImageSetProperties = {
  /** The image set identifier. */
  imageSetId: string;
  /** The image set version identifier. */
  versionId: string;
  /** The image set state. */
  imageSetState: ImageSetStateVariantEsibld;
  /** The image set workflow status. */
  imageSetWorkflowStatus?: ImageSetWorkflowStatusVariantYxjkpu;
  /** The timestamp when the image set properties were created. */
  createdAt?: Date;
  /** The timestamp when the image set properties were updated. */
  updatedAt?: Date;
  /** The timestamp when the image set properties were deleted. */
  deletedAt?: Date;
  /** The error message thrown if an image set action fails. */
  message?: string;
  overrides?: Overrides;
  /** The flag to determine whether the image set is primary or not. */
  isPrimary?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageSetPropertiesSchema: Schema<ImageSetProperties> = s.object<ImageSetProperties>(
  {
    imageSetId: s.string(),
    versionId: s.string(),
    imageSetState: imageSetStateVariantEsibldSchema,
    imageSetWorkflowStatus: s.optional(s.lazy(() => imageSetWorkflowStatusVariantYxjkpuSchema)),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    deletedAt: s.optional(s.dateTime()),
    message: s.optional(s.string()),
    overrides: s.optional(s.lazy(() => overridesSchema)),
    isPrimary: s.optional(s.boolean()),
    _keysMap: {
      imageSetWorkflowStatus: "ImageSetWorkflowStatus",
    },
  },
  { additionalProperties: s.json() },
);
