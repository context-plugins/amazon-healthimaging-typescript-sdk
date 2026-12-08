import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  imageSetStateCopySourceImageSetPropertiesSchema,
  type ImageSetStateCopySourceImageSetProperties,
} from "./image-set-state-copy-source-image-set-properties.js";
import {
  imageSetWorkflowStatusCopySourceImageSetPropertiesSchema,
  type ImageSetWorkflowStatusCopySourceImageSetProperties,
} from "./image-set-workflow-status-copy-source-image-set-properties.js";

export type CopySourceImageSetProperties = {
  /** The image set identifier for the copied source image set. */
  imageSetId: string;
  /** The latest version identifier for the copied source image set. */
  latestVersionId: string;
  /** The image set state of the copied source image set. */
  imageSetState?: ImageSetStateCopySourceImageSetProperties;
  /** The workflow status of the copied source image set. */
  imageSetWorkflowStatus?: ImageSetWorkflowStatusCopySourceImageSetProperties;
  /** The timestamp when the source image set properties were created. */
  createdAt?: Date;
  /** The timestamp when the source image set properties were updated. */
  updatedAt?: Date;
  /** The Amazon Resource Name (ARN) assigned to the source image set. */
  imageSetArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const copySourceImageSetPropertiesSchema: Schema<CopySourceImageSetProperties> =
  s.object<CopySourceImageSetProperties>(
    {
      imageSetId: s.string(),
      latestVersionId: s.string(),
      imageSetState: s.optional(s.lazy(() => imageSetStateCopySourceImageSetPropertiesSchema)),
      imageSetWorkflowStatus: s.optional(
        s.lazy(() => imageSetWorkflowStatusCopySourceImageSetPropertiesSchema),
      ),
      createdAt: s.optional(s.dateTime()),
      updatedAt: s.optional(s.dateTime()),
      imageSetArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
