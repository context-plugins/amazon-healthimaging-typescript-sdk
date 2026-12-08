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

export type UpdateImageSetMetadataResponse = {
  /** The data store identifier. */
  datastoreId: string;
  /** The image set identifier. */
  imageSetId: string;
  /** The latest image set version identifier. */
  latestVersionId: string;
  /** The image set state. */
  imageSetState: ImageSetStateVariantEsibld;
  /** The image set workflow status. */
  imageSetWorkflowStatus?: ImageSetWorkflowStatusVariantYxjkpu;
  /** The timestamp when image set metadata was created. */
  createdAt?: Date;
  /** The timestamp when image set metadata was updated. */
  updatedAt?: Date;
  /** The error message thrown if an update image set metadata action fails. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateImageSetMetadataResponseSchema: Schema<UpdateImageSetMetadataResponse> =
  s.object<UpdateImageSetMetadataResponse>(
    {
      datastoreId: s.string(),
      imageSetId: s.string(),
      latestVersionId: s.string(),
      imageSetState: imageSetStateVariantEsibldSchema,
      imageSetWorkflowStatus: s.optional(s.lazy(() => imageSetWorkflowStatusVariantYxjkpuSchema)),
      createdAt: s.optional(s.dateTime()),
      updatedAt: s.optional(s.dateTime()),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
