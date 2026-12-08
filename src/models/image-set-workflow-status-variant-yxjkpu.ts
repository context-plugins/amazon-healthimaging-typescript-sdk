import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The image set workflow status. */
export const ImageSetWorkflowStatusVariantYxjkpu = {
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
export type ImageSetWorkflowStatusVariantYxjkpu =
  | (typeof ImageSetWorkflowStatusVariantYxjkpu)[keyof typeof ImageSetWorkflowStatusVariantYxjkpu]
  | (string & {});

export const imageSetWorkflowStatusVariantYxjkpuSchema: EnumSchema<ImageSetWorkflowStatusVariantYxjkpu> =
  s.enumOf<ImageSetWorkflowStatusVariantYxjkpu>(ImageSetWorkflowStatusVariantYxjkpu);
