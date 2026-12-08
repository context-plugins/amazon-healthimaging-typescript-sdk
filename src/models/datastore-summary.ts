import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datastoreStatusSchema, type DatastoreStatus } from "./datastore-status.js";

export type DatastoreSummary = {
  /** The data store identifier. */
  datastoreId: string;
  /** The data store name. */
  datastoreName: string;
  /** The data store status. */
  datastoreStatus: DatastoreStatus;
  /** The Amazon Resource Name (ARN) for the data store. */
  datastoreArn?: string;
  /** The timestamp when the data store was created. */
  createdAt?: Date;
  /** The timestamp when the data store was last updated. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datastoreSummarySchema: Schema<DatastoreSummary> = s.object<DatastoreSummary>(
  {
    datastoreId: s.string(),
    datastoreName: s.string(),
    datastoreStatus: datastoreStatusSchema,
    datastoreArn: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
