import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datastoreStatusSchema, type DatastoreStatus } from "./datastore-status.js";
import { losslessStorageFormatSchema, type LosslessStorageFormat } from "./lossless-storage-format.js";

export type DatastoreProperties = {
  /** The data store identifier. */
  datastoreId: string;
  /** The data store name. */
  datastoreName: string;
  /** The data store status. */
  datastoreStatus: DatastoreStatus;
  /**
   * The Amazon Resource Name (ARN) assigned to the Key Management Service (KMS) key for accessing
   * encrypted data.
   */
  kmsKeyArn?: string;
  /** The ARN of the authorizer's Lambda function. */
  lambdaAuthorizerArn?: string;
  /** The datastore's lossless storage format. */
  losslessStorageFormat?: LosslessStorageFormat;
  /** The Amazon Resource Name (ARN) for the data store. */
  datastoreArn?: string;
  /** The timestamp when the data store was created. */
  createdAt?: Date;
  /** The timestamp when the data store was last updated. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datastorePropertiesSchema: Schema<DatastoreProperties> = s.object<DatastoreProperties>(
  {
    datastoreId: s.string(),
    datastoreName: s.string(),
    datastoreStatus: datastoreStatusSchema,
    kmsKeyArn: s.optional(s.string()),
    lambdaAuthorizerArn: s.optional(s.string()),
    losslessStorageFormat: s.optional(s.lazy(() => losslessStorageFormatSchema)),
    datastoreArn: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
