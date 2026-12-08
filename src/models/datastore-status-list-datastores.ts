import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DatastoreStatusListDatastores = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Active: "ACTIVE",
  Deleting: "DELETING",
  Deleted: "DELETED",
} as const;
export type DatastoreStatusListDatastores =
  | (typeof DatastoreStatusListDatastores)[keyof typeof DatastoreStatusListDatastores]
  | (string & {});

export const datastoreStatusListDatastoresSchema: EnumSchema<DatastoreStatusListDatastores> =
  s.enumOf<DatastoreStatusListDatastores>(DatastoreStatusListDatastores);
