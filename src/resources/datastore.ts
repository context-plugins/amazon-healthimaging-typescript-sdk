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
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  copyImageSetInformationSchema,
  type CopyImageSetInformation,
} from "../models/copy-image-set-information.js";
import { copyImageSetResponseSchema, type CopyImageSetResponse } from "../models/copy-image-set-response.js";
import {
  createDatastoreResponseSchema,
  type CreateDatastoreResponse,
} from "../models/create-datastore-response.js";
import { datastoreRequestSchema, type DatastoreRequest } from "../models/datastore-request.js";
import {
  datastoreStatusListDatastoresSchema,
  type DatastoreStatusListDatastores,
} from "../models/datastore-status-list-datastores.js";
import {
  deleteDatastoreResponseSchema,
  type DeleteDatastoreResponse,
} from "../models/delete-datastore-response.js";
import {
  deleteImageSetResponseSchema,
  type DeleteImageSetResponse,
} from "../models/delete-image-set-response.js";
import { getDatastoreResponseSchema, type GetDatastoreResponse } from "../models/get-datastore-response.js";
import {
  getImageFrameResponseSchema,
  type GetImageFrameResponse,
} from "../models/get-image-frame-response.js";
import {
  getImageSetMetadataResponseSchema,
  type GetImageSetMetadataResponse,
} from "../models/get-image-set-metadata-response.js";
import { getImageSetResponseSchema, type GetImageSetResponse } from "../models/get-image-set-response.js";
import {
  imageFrameInformationSchema,
  type ImageFrameInformation,
} from "../models/image-frame-information.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listDatastoresResponseSchema,
  type ListDatastoresResponse,
} from "../models/list-datastores-response.js";
import {
  listImageSetVersionsResponseSchema,
  type ListImageSetVersionsResponse,
} from "../models/list-image-set-versions-response.js";
import { metadataUpdatesSchema, type MetadataUpdates } from "../models/metadata-updates.js";
import {
  notAcceptableExceptionSchema,
  type NotAcceptableException,
} from "../models/not-acceptable-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { searchCriteriaSchema, type SearchCriteria } from "../models/search-criteria.js";
import {
  searchImageSetsResponseSchema,
  type SearchImageSetsResponse,
} from "../models/search-image-sets-response.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateImageSetMetadataResponseSchema,
  type UpdateImageSetMetadataResponse,
} from "../models/update-image-set-metadata-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Datastore {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Copy Image Set
   *
   * @remarks
   * Copy an image set.
   *
   * @returns Success
   *
   * @throws {@link Datastore.CopyImageSetError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonHealthimagingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  copyImageSet(
    request: Datastore.CopyImageSetRequest,
    options?: RequestOptions,
  ): ApiPromise<CopyImageSetResponse, Datastore.CopyImageSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/datastore/{datastoreId}/imageSet/{sourceImageSetId}/copyImageSet",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "datastoreId", value: request.datastoreId, schema: s.string() },
          { name: "sourceImageSetId", value: request.sourceImageSetId, schema: s.string() },
        ],
        query: [
          { name: "force", value: request.force, schema: s.optional(s.boolean()) },
          { name: "promoteToPrimary", value: request.promoteToPrimary, schema: s.optional(s.boolean()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => copyImageSetInformationSchema)),
        },
      },
      {
        success: { kind: "json", schema: copyImageSetResponseSchema },
        errorFactory: Datastore.CopyImageSetError,
      },
      options,
    );
  }

  /**
   * Create Datastore
   *
   * @remarks
   * Create a data store.
   *
   * @returns Success
   *
   * @throws {@link Datastore.CreateDatastoreError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthimagingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDatastore(
    request: Datastore.CreateDatastoreRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateDatastoreResponse, Datastore.CreateDatastoreError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/datastore"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => datastoreRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createDatastoreResponseSchema },
        errorFactory: Datastore.CreateDatastoreError,
      },
      options,
    );
  }

  /**
   * Delete Datastore
   *
   * @remarks
   * Delete a data store. Before a data store can be deleted, you must first delete all image sets
   * within it.
   *
   * @returns Success
   *
   * @throws {@link Datastore.DeleteDatastoreError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthimagingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDatastore(
    request: Datastore.DeleteDatastoreRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteDatastoreResponse, Datastore.DeleteDatastoreError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/datastore/{datastoreId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "datastoreId", value: request.datastoreId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteDatastoreResponseSchema },
        errorFactory: Datastore.DeleteDatastoreError,
      },
      options,
    );
  }

  /**
   * Delete Image Set
   *
   * @remarks
   * Delete an image set.
   *
   * @returns Success
   *
   * @throws {@link Datastore.DeleteImageSetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthimagingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteImageSet(
    request: Datastore.DeleteImageSetRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteImageSetResponse, Datastore.DeleteImageSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/datastore/{datastoreId}/imageSet/{imageSetId}/deleteImageSet"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "datastoreId", value: request.datastoreId, schema: s.string() },
          { name: "imageSetId", value: request.imageSetId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteImageSetResponseSchema },
        errorFactory: Datastore.DeleteImageSetError,
      },
      options,
    );
  }

  /**
   * Get Datastore
   *
   * @remarks
   * Get data store properties.
   *
   * @returns Success
   *
   * @throws {@link Datastore.GetDatastoreError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonHealthimagingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDatastore(
    request: Datastore.GetDatastoreRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDatastoreResponse, Datastore.GetDatastoreError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/datastore/{datastoreId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "datastoreId", value: request.datastoreId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDatastoreResponseSchema },
        errorFactory: Datastore.GetDatastoreError,
      },
      options,
    );
  }

  /**
   * Get Image Frame
   *
   * @remarks
   * Get an image frame (pixel data) for an image set.
   *
   * @returns Success
   *
   * @throws {@link Datastore.GetImageFrameError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonHealthimagingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getImageFrame(
    request: Datastore.GetImageFrameRequest,
    options?: RequestOptions,
  ): ApiPromise<GetImageFrameResponse, Datastore.GetImageFrameError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/datastore/{datastoreId}/imageSet/{imageSetId}/getImageFrame"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "datastoreId", value: request.datastoreId, schema: s.string() },
          { name: "imageSetId", value: request.imageSetId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => imageFrameInformationSchema)),
        },
      },
      {
        success: { kind: "json", schema: getImageFrameResponseSchema },
        errorFactory: Datastore.GetImageFrameError,
      },
      options,
    );
  }

  /**
   * Get Image Set
   *
   * @remarks
   * Get image set properties.
   *
   * @returns Success
   *
   * @throws {@link Datastore.GetImageSetError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonHealthimagingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getImageSet(
    request: Datastore.GetImageSetRequest,
    options?: RequestOptions,
  ): ApiPromise<GetImageSetResponse, Datastore.GetImageSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/datastore/{datastoreId}/imageSet/{imageSetId}/getImageSet"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "datastoreId", value: request.datastoreId, schema: s.string() },
          { name: "imageSetId", value: request.imageSetId, schema: s.string() },
        ],
        query: [{ name: "version", value: request.version, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getImageSetResponseSchema },
        errorFactory: Datastore.GetImageSetError,
      },
      options,
    );
  }

  /**
   * Get Image Set Metadata
   *
   * @remarks
   * Get metadata attributes for an image set.
   *
   * @returns Success
   *
   * @throws {@link Datastore.GetImageSetMetadataError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthimagingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getImageSetMetadata(
    request: Datastore.GetImageSetMetadataRequest,
    options?: RequestOptions,
  ): ApiPromise<GetImageSetMetadataResponse, Datastore.GetImageSetMetadataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/datastore/{datastoreId}/imageSet/{imageSetId}/getImageSetMetadata",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "datastoreId", value: request.datastoreId, schema: s.string() },
          { name: "imageSetId", value: request.imageSetId, schema: s.string() },
        ],
        query: [{ name: "version", value: request.version, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getImageSetMetadataResponseSchema },
        errorFactory: Datastore.GetImageSetMetadataError,
      },
      options,
    );
  }

  /**
   * List Datastores
   *
   * @remarks
   * List data stores.
   *
   * @returns Success
   *
   * @throws {@link Datastore.ListDatastoresError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthimagingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDatastores(
    request: Datastore.ListDatastoresRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListDatastoresResponse, Datastore.ListDatastoresError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/datastore"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          {
            name: "datastoreStatus",
            value: request.datastoreStatus,
            schema: s.optional(s.lazy(() => datastoreStatusListDatastoresSchema)),
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDatastoresResponseSchema },
        errorFactory: Datastore.ListDatastoresError,
      },
      options,
    );
  }

  /**
   * List Image Set Versions
   *
   * @remarks
   * List image set versions.
   *
   * @returns Success
   *
   * @throws {@link Datastore.ListImageSetVersionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthimagingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listImageSetVersions(
    request: Datastore.ListImageSetVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListImageSetVersionsResponse, Datastore.ListImageSetVersionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/datastore/{datastoreId}/imageSet/{imageSetId}/listImageSetVersions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "datastoreId", value: request.datastoreId, schema: s.string() },
          { name: "imageSetId", value: request.imageSetId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listImageSetVersionsResponseSchema },
        errorFactory: Datastore.ListImageSetVersionsError,
      },
      options,
    );
  }

  /**
   * Search Image Sets
   *
   * @remarks
   * Search image sets based on defined input attributes. SearchImageSets accepts a single search
   * query parameter and returns a paginated response of all image sets that have the matching
   * criteria. All date range queries must be input as (lowerBound, upperBound). By default,
   * SearchImageSets uses the updatedAt field for sorting in descending order from newest to oldest.
   *
   * @returns Success
   *
   * @throws {@link Datastore.SearchImageSetsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthimagingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  searchImageSets(
    request: Datastore.SearchImageSetsRequest,
    options?: RequestOptions,
  ): ApiPromise<SearchImageSetsResponse, Datastore.SearchImageSetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/datastore/{datastoreId}/searchImageSets"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "datastoreId", value: request.datastoreId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => searchCriteriaSchema)) },
      },
      {
        success: { kind: "json", schema: searchImageSetsResponseSchema },
        errorFactory: Datastore.SearchImageSetsError,
      },
      options,
    );
  }

  /**
   * Update Image Set Metadata
   *
   * @remarks
   * Update image set metadata attributes.
   *
   * @returns Success
   *
   * @throws {@link Datastore.UpdateImageSetMetadataError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonHealthimagingError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateImageSetMetadata(
    request: Datastore.UpdateImageSetMetadataRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateImageSetMetadataResponse, Datastore.UpdateImageSetMetadataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/datastore/{datastoreId}/imageSet/{imageSetId}/updateImageSetMetadata",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "datastoreId", value: request.datastoreId, schema: s.string() },
          { name: "imageSetId", value: request.imageSetId, schema: s.string() },
        ],
        query: [
          { name: "latestVersion", value: request.latestVersion, schema: s.string() },
          { name: "force", value: request.force, schema: s.optional(s.boolean()) },
          {
            name: "includeStudyImageSets",
            value: request.includeStudyImageSets,
            schema: s.optional(s.boolean()),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => metadataUpdatesSchema)) },
      },
      {
        success: { kind: "json", schema: updateImageSetMetadataResponseSchema },
        errorFactory: Datastore.UpdateImageSetMetadataError,
      },
      options,
    );
  }
}

export namespace Datastore {
  export type CopyImageSetRequest = {
    /** The data store identifier. */
    datastoreId: string;
    /** The source image set identifier. */
    sourceImageSetId: string;
    /**
     * Providing this parameter will force completion of the CopyImageSet operation, even if there
     * are inconsistent Patient, Study, and/or Series level metadata elements between the
     * sourceImageSet and destinationImageSet.
     */
    force?: boolean;
    /**
     * Providing this parameter will configure the CopyImageSet operation to promote the given image
     * set to the primary DICOM hierarchy. If successful, a new primary image set ID will be
     * returned as the destination image set.
     */
    promoteToPrimary?: boolean;
    body?: CopyImageSetInformation;
  };

  export class CopyImageSetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CopyImageSetError> = [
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

  export type CreateDatastoreRequest = {
    body?: DatastoreRequest;
  };

  export class CreateDatastoreError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDatastoreError> = [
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

  export type DeleteDatastoreRequest = {
    /** The data store identifier. */
    datastoreId: string;
  };

  export class DeleteDatastoreError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDatastoreError> = [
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

  export type DeleteImageSetRequest = {
    /** The data store identifier. */
    datastoreId: string;
    /** The image set identifier. */
    imageSetId: string;
  };

  export class DeleteImageSetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteImageSetError> = [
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

  export type GetDatastoreRequest = {
    /** The data store identifier. */
    datastoreId: string;
  };

  export class GetDatastoreError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDatastoreError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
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

  export type GetImageFrameRequest = {
    /** The data store identifier. */
    datastoreId: string;
    /** The image set identifier. */
    imageSetId: string;
    body?: ImageFrameInformation;
  };

  export class GetImageFrameError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notAcceptableException", NotAcceptableException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetImageFrameError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 406,
        kind: "notAcceptableException",
        decode: { kind: "json", schema: notAcceptableExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetImageSetRequest = {
    /** The data store identifier. */
    datastoreId: string;
    /** The image set identifier. */
    imageSetId: string;
    /** The image set version identifier. */
    version?: string;
  };

  export class GetImageSetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetImageSetError> = [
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

  export type GetImageSetMetadataRequest = {
    /** The data store identifier. */
    datastoreId: string;
    /** The image set identifier. */
    imageSetId: string;
    /** The image set version identifier. */
    version?: string;
  };

  export class GetImageSetMetadataError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetImageSetMetadataError> = [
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

  export type ListDatastoresRequest = {
    /** The data store status. */
    datastoreStatus?: DatastoreStatusListDatastores;
    /** The pagination token used to request the list of data stores on the next page. */
    nextToken?: string;
    /** Valid Range: Minimum value of 1. Maximum value of 50. */
    maxResults?: number;
  };

  export class ListDatastoresError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDatastoresError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListImageSetVersionsRequest = {
    /** The data store identifier. */
    datastoreId: string;
    /** The image set identifier. */
    imageSetId: string;
    /** The pagination token used to request the list of image set versions on the next page. */
    nextToken?: string;
    /** The max results count. */
    maxResults?: number;
  };

  export class ListImageSetVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListImageSetVersionsError> = [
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

  export type SearchImageSetsRequest = {
    /** The identifier of the data store where the image sets reside. */
    datastoreId: string;
    /** The maximum number of results that can be returned in a search. */
    maxResults?: number;
    /**
     * The token used for pagination of results returned in the response. Use the token returned
     * from the previous request to continue results where the previous request ended.
     */
    nextToken?: string;
    body?: SearchCriteria;
  };

  export class SearchImageSetsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchImageSetsError> = [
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

  export type UpdateImageSetMetadataRequest = {
    /** The data store identifier. */
    datastoreId: string;
    /** The image set identifier. */
    imageSetId: string;
    /** The latest image set version identifier. */
    latestVersion: string;
    /**
     * Setting this flag will force the UpdateImageSetMetadata operation for the following
     * attributes: Tag.StudyInstanceUID, Tag.SeriesInstanceUID, Tag.SOPInstanceUID, and Tag.StudyID
     * Adding, removing, or updating private tags for an individual SOP Instance
     */
    force?: boolean;
    /**
     * Flag to apply the metadata updates to all image sets in the same Study as the requested image
     * set ID.
     */
    includeStudyImageSets?: boolean;
    body?: MetadataUpdates;
  };

  export class UpdateImageSetMetadataError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateImageSetMetadataError> = [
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
