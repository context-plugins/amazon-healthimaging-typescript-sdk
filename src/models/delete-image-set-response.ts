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

export type DeleteImageSetResponse = {
  /** The data store identifier. */
  datastoreId: string;
  /** The image set identifier. */
  imageSetId: string;
  /** The image set state. */
  imageSetState: ImageSetStateVariantEsibld;
  /** The image set workflow status. */
  imageSetWorkflowStatus: ImageSetWorkflowStatusVariantYxjkpu;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteImageSetResponseSchema: Schema<DeleteImageSetResponse> = s.object<DeleteImageSetResponse>(
  {
    datastoreId: s.string(),
    imageSetId: s.string(),
    imageSetState: imageSetStateVariantEsibldSchema,
    imageSetWorkflowStatus: imageSetWorkflowStatusVariantYxjkpuSchema,
  },
  { additionalProperties: s.json() },
);
