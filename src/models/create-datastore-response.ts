import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datastoreStatusSchema, type DatastoreStatus } from "./datastore-status.js";

export type CreateDatastoreResponse = {
  /** The data store identifier. */
  datastoreId: string;
  /** The data store status. */
  datastoreStatus: DatastoreStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDatastoreResponseSchema: Schema<CreateDatastoreResponse> =
  s.object<CreateDatastoreResponse>(
    {
      datastoreId: s.string(),
      datastoreStatus: datastoreStatusSchema,
    },
    { additionalProperties: s.json() },
  );
