import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The workflow status of the copied source image set. */
export const ImageSetWorkflowStatusCopySourceImageSetProperties = {
  Created: "CREATED",
  Copied: "COPIED",
  Copying: "COPYING",
  CopyingWithReadOnlyAccess: "COPYING_WITH_READ_ONLY_ACCESS",
  CopyFailed: "COPY_FAILED",
  Updating: "UPDATING",
  UpdatingForStudyConsistency: "UPDATING_FOR_STUDY_CONSISTENCY",
  Updated: "UPDATED",
  UpdateFailed: "UPDATE_FAILED",
  Deleting: "DELETING",
  Deleted: "DELETED",
  Importing: "IMPORTING",
  Imported: "IMPORTED",
  ImportFailed: "IMPORT_FAILED",
} as const;
export type ImageSetWorkflowStatusCopySourceImageSetProperties =
  | (typeof ImageSetWorkflowStatusCopySourceImageSetProperties)[keyof typeof ImageSetWorkflowStatusCopySourceImageSetProperties]
  | (string & {});

export const imageSetWorkflowStatusCopySourceImageSetPropertiesSchema: EnumSchema<ImageSetWorkflowStatusCopySourceImageSetProperties> =
  s.enumOf<ImageSetWorkflowStatusCopySourceImageSetProperties>(
    ImageSetWorkflowStatusCopySourceImageSetProperties,
  );
