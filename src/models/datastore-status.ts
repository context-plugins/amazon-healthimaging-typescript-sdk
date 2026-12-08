import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data store status. */
export const DatastoreStatus = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Active: "ACTIVE",
  Deleting: "DELETING",
  Deleted: "DELETED",
} as const;
export type DatastoreStatus = (typeof DatastoreStatus)[keyof typeof DatastoreStatus] | (string & {});

export const datastoreStatusSchema: EnumSchema<DatastoreStatus> = s.enumOf<DatastoreStatus>(DatastoreStatus);
