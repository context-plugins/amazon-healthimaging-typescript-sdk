import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  getDicomImportJobResponseSchema,
  type GetDicomImportJobResponse,
} from "../models/get-dicom-import-job-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class GetDicomImportJob {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get DICOMImport Job
   *
   * @remarks
   * Get the import job properties to learn more about the job or job progress. The jobStatus refers
   * to the execution of the import job. Therefore, an import job can return a jobStatus as
   * COMPLETED even if validation issues are discovered during the import process. If a jobStatus
   * returns as COMPLETED, we still recommend you review the output manifests written to S3, as they
   * provide details on the success or failure of individual P10 object imports.
   *
   * @returns Success
   *
   * @throws {@link GetDicomImportJob.GetDicomImportJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthimagingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDicomImportJob(
    request: GetDicomImportJob.GetDicomImportJobRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDicomImportJobResponse, GetDicomImportJob.GetDicomImportJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/getDICOMImportJob/datastore/{datastoreId}/job/{jobId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "datastoreId", value: request.datastoreId, schema: s.string() },
          { name: "jobId", value: request.jobId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDicomImportJobResponseSchema },
        errorFactory: GetDicomImportJob.GetDicomImportJobError,
      },
      options,
    );
  }
}

export namespace GetDicomImportJob {
  export type GetDicomImportJobRequest = {
    /** The data store identifier. */
    datastoreId: string;
    /** The import job identifier. */
    jobId: string;
  };

  export class GetDicomImportJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDicomImportJobError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
