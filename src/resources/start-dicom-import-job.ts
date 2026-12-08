import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  startDicomImportJobDatastoreRequestSchema,
  type StartDicomImportJobDatastoreRequest,
} from "../models/start-dicom-import-job-datastore-request.js";
import {
  startDicomImportJobResponseSchema,
  type StartDicomImportJobResponse,
} from "../models/start-dicom-import-job-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class StartDicomImportJob {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Start DICOMImport Job
   *
   * @remarks
   * Start importing bulk data into an ACTIVE data store. The import job imports DICOM P10 files or
   * enhances existing DICOM files with JSON metadata. The importConfiguration parameter specifies
   * the import type. The data is found in the S3 prefix specified by the inputS3Uri parameter. The
   * import job stores processing results in the file specified by the outputS3Uri parameter.
   *
   * @returns Success
   *
   * @throws {@link StartDicomImportJob.StartDicomImportJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthimagingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startDicomImportJob(
    request: StartDicomImportJob.StartDicomImportJobRequest,
    options?: RequestOptions,
  ): ApiPromise<StartDicomImportJobResponse, StartDicomImportJob.StartDicomImportJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/startDICOMImportJob/datastore/{datastoreId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "datastoreId", value: request.datastoreId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => startDicomImportJobDatastoreRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startDicomImportJobResponseSchema },
        errorFactory: StartDicomImportJob.StartDicomImportJobError,
      },
      options,
    );
  }
}

export namespace StartDicomImportJob {
  export type StartDicomImportJobRequest = {
    /** The data store identifier. */
    datastoreId: string;
    body?: StartDicomImportJobDatastoreRequest;
  };

  export class StartDicomImportJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartDicomImportJobError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
