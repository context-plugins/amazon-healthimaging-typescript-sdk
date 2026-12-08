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
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  jobStatusListDicomImportJobsSchema,
  type JobStatusListDicomImportJobs,
} from "../models/job-status-list-dicom-import-jobs.js";
import {
  listDicomImportJobsResponseSchema,
  type ListDicomImportJobsResponse,
} from "../models/list-dicom-import-jobs-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class ListDicomImportJobs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List DICOMImport Jobs
   *
   * @remarks
   * List import jobs created for a specific data store.
   *
   * @returns Success
   *
   * @throws {@link ListDicomImportJobs.ListDicomImportJobsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthimagingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDicomImportJobs(
    request: ListDicomImportJobs.ListDicomImportJobsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDicomImportJobsResponse, ListDicomImportJobs.ListDicomImportJobsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/listDICOMImportJobs/datastore/{datastoreId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "datastoreId", value: request.datastoreId, schema: s.string() }],
        query: [
          {
            name: "jobStatus",
            value: request.jobStatus,
            schema: s.optional(s.lazy(() => jobStatusListDicomImportJobsSchema)),
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDicomImportJobsResponseSchema },
        errorFactory: ListDicomImportJobs.ListDicomImportJobsError,
      },
      options,
    );
  }
}

export namespace ListDicomImportJobs {
  export type ListDicomImportJobsRequest = {
    /** The data store identifier. */
    datastoreId: string;
    /** The filters for listing import jobs based on status. */
    jobStatus?: JobStatusListDicomImportJobs;
    /** The pagination token used to request the list of import jobs on the next page. */
    nextToken?: string;
    /** The max results count. The upper bound is determined by load testing. */
    maxResults?: number;
  };

  export class ListDicomImportJobsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDicomImportJobsError> = [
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
