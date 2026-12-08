import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageSetStateSchema, type ImageSetState } from "./image-set-state.js";
import { imageSetWorkflowStatusSchema, type ImageSetWorkflowStatus } from "./image-set-workflow-status.js";

export type CopyDestinationImageSetProperties = {
  /** The image set identifier of the copied image set properties. */
  imageSetId: string;
  /** The latest version identifier for the destination image set properties. */
  latestVersionId: string;
  /** The image set state of the destination image set properties. */
  imageSetState?: ImageSetState;
  /** The image set workflow status of the destination image set properties. */
  imageSetWorkflowStatus?: ImageSetWorkflowStatus;
  /** The timestamp when the destination image set properties were created. */
  createdAt?: Date;
  /** The timestamp when the destination image set properties were last updated. */
  updatedAt?: Date;
  /** The Amazon Resource Name (ARN) assigned to the destination image set. */
  imageSetArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const copyDestinationImageSetPropertiesSchema: Schema<CopyDestinationImageSetProperties> =
  s.object<CopyDestinationImageSetProperties>(
    {
      imageSetId: s.string(),
      latestVersionId: s.string(),
      imageSetState: s.optional(s.lazy(() => imageSetStateSchema)),
      imageSetWorkflowStatus: s.optional(s.lazy(() => imageSetWorkflowStatusSchema)),
      createdAt: s.optional(s.dateTime()),
      updatedAt: s.optional(s.dateTime()),
      imageSetArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
