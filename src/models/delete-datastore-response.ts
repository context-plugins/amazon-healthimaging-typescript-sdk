import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datastoreStatusSchema, type DatastoreStatus } from "./datastore-status.js";

export type DeleteDatastoreResponse = {
  /** The data store identifier. */
  datastoreId: string;
  /** The data store status. */
  datastoreStatus: DatastoreStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDatastoreResponseSchema: Schema<DeleteDatastoreResponse> =
  s.object<DeleteDatastoreResponse>(
    {
      datastoreId: s.string(),
      datastoreStatus: datastoreStatusSchema,
    },
    { additionalProperties: s.json() },
  );
