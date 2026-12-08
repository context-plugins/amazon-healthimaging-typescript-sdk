import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  losslessStorageFormatDatastoreRequestSchema,
  type LosslessStorageFormatDatastoreRequest,
} from "./lossless-storage-format-datastore-request.js";

export type DatastoreRequest = {
  /** The data store name. */
  datastoreName?: string;
  /** A unique identifier for API idempotency. */
  clientToken: string;
  /** The tags provided when creating a data store. */
  tags?: Record<string, string>;
  /**
   * The Amazon Resource Name (ARN) assigned to the Key Management Service (KMS) key for accessing
   * encrypted data.
   */
  kmsKeyArn?: string;
  /** The ARN of the authorizer's Lambda function. */
  lambdaAuthorizerArn?: string;
  /** The lossless storage format for the datastore. */
  losslessStorageFormat?: LosslessStorageFormatDatastoreRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datastoreRequestSchema: Schema<DatastoreRequest> = s.object<DatastoreRequest>(
  {
    datastoreName: s.optional(s.string()),
    clientToken: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    kmsKeyArn: s.optional(s.string()),
    lambdaAuthorizerArn: s.optional(s.string()),
    losslessStorageFormat: s.optional(s.lazy(() => losslessStorageFormatDatastoreRequestSchema)),
  },
  { additionalProperties: s.json() },
);
