import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The image set workflow status of the destination image set properties. */
export const ImageSetWorkflowStatus = {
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
export type ImageSetWorkflowStatus =
  | (typeof ImageSetWorkflowStatus)[keyof typeof ImageSetWorkflowStatus]
  | (string & {});

export const imageSetWorkflowStatusSchema: EnumSchema<ImageSetWorkflowStatus> =
  s.enumOf<ImageSetWorkflowStatus>(ImageSetWorkflowStatus);
