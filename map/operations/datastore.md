<!-- Generated file — do not edit; regenerated with the SDK. -->

# Datastore — operations

Accessor: `client.datastore` · Source: `src/resources/datastore.ts` · 12 operations · Request and error types: namespace `Datastore`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-healthimaging`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### copyImageSet

- **Signature**: `copyImageSet(request: Datastore.CopyImageSetRequest, options?: RequestOptions): ApiPromise<CopyImageSetResponse, Datastore.CopyImageSetError>`
- **Wire**: `POST /datastore/{datastoreId}/imageSet/{sourceImageSetId}/copyImageSet`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CopyImageSetResponse`
- **Error**: `AmazonHealthimagingError` with `kind: "api"`, an instance of `Datastore.CopyImageSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datastore.CopyImageSetRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datastoreId` | `path` | `string` | yes |
| `sourceImageSetId` | `path` | `string` | yes |
| `force` | `query` | `boolean` | no |
| `promoteToPrimary` | `query` | `boolean` | no |
| `body` | `body` | `CopyImageSetInformation` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CopyImageSetInformation` | `copyImageSetInformationSchema` | `src/models/copy-image-set-information.ts` |
| `CopyImageSetResponse` | `copyImageSetResponseSchema` | `src/models/copy-image-set-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createDatastore

- **Signature**: `createDatastore(request?: Datastore.CreateDatastoreRequest, options?: RequestOptions): ApiPromise<CreateDatastoreResponse, Datastore.CreateDatastoreError>`
- **Wire**: `POST /datastore`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDatastoreResponse`
- **Error**: `AmazonHealthimagingError` with `kind: "api"`, an instance of `Datastore.CreateDatastoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datastore.CreateDatastoreRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DatastoreRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DatastoreRequest` | `datastoreRequestSchema` | `src/models/datastore-request.ts` |
| `CreateDatastoreResponse` | `createDatastoreResponseSchema` | `src/models/create-datastore-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteDatastore

- **Signature**: `deleteDatastore(request: Datastore.DeleteDatastoreRequest, options?: RequestOptions): ApiPromise<DeleteDatastoreResponse, Datastore.DeleteDatastoreError>`
- **Wire**: `DELETE /datastore/{datastoreId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteDatastoreResponse`
- **Error**: `AmazonHealthimagingError` with `kind: "api"`, an instance of `Datastore.DeleteDatastoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datastore.DeleteDatastoreRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datastoreId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteDatastoreResponse` | `deleteDatastoreResponseSchema` | `src/models/delete-datastore-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteImageSet

- **Signature**: `deleteImageSet(request: Datastore.DeleteImageSetRequest, options?: RequestOptions): ApiPromise<DeleteImageSetResponse, Datastore.DeleteImageSetError>`
- **Wire**: `POST /datastore/{datastoreId}/imageSet/{imageSetId}/deleteImageSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteImageSetResponse`
- **Error**: `AmazonHealthimagingError` with `kind: "api"`, an instance of `Datastore.DeleteImageSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datastore.DeleteImageSetRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datastoreId` | `path` | `string` | yes |
| `imageSetId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteImageSetResponse` | `deleteImageSetResponseSchema` | `src/models/delete-image-set-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getDatastore

- **Signature**: `getDatastore(request: Datastore.GetDatastoreRequest, options?: RequestOptions): ApiPromise<GetDatastoreResponse, Datastore.GetDatastoreError>`
- **Wire**: `GET /datastore/{datastoreId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDatastoreResponse`
- **Error**: `AmazonHealthimagingError` with `kind: "api"`, an instance of `Datastore.GetDatastoreError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datastore.GetDatastoreRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datastoreId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDatastoreResponse` | `getDatastoreResponseSchema` | `src/models/get-datastore-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getImageFrame

- **Signature**: `getImageFrame(request: Datastore.GetImageFrameRequest, options?: RequestOptions): ApiPromise<GetImageFrameResponse, Datastore.GetImageFrameError>`
- **Wire**: `POST /datastore/{datastoreId}/imageSet/{imageSetId}/getImageFrame`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetImageFrameResponse`
- **Error**: `AmazonHealthimagingError` with `kind: "api"`, an instance of `Datastore.GetImageFrameError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"notAcceptableException"` [406] `NotAcceptableException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datastore.GetImageFrameRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datastoreId` | `path` | `string` | yes |
| `imageSetId` | `path` | `string` | yes |
| `body` | `body` | `ImageFrameInformation` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ImageFrameInformation` | `imageFrameInformationSchema` | `src/models/image-frame-information.ts` |
| `GetImageFrameResponse` | `getImageFrameResponseSchema` | `src/models/get-image-frame-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotAcceptableException` | `notAcceptableExceptionSchema` | `src/models/not-acceptable-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getImageSet

- **Signature**: `getImageSet(request: Datastore.GetImageSetRequest, options?: RequestOptions): ApiPromise<GetImageSetResponse, Datastore.GetImageSetError>`
- **Wire**: `POST /datastore/{datastoreId}/imageSet/{imageSetId}/getImageSet`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetImageSetResponse`
- **Error**: `AmazonHealthimagingError` with `kind: "api"`, an instance of `Datastore.GetImageSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datastore.GetImageSetRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datastoreId` | `path` | `string` | yes |
| `imageSetId` | `path` | `string` | yes |
| `version` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetImageSetResponse` | `getImageSetResponseSchema` | `src/models/get-image-set-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getImageSetMetadata

- **Signature**: `getImageSetMetadata(request: Datastore.GetImageSetMetadataRequest, options?: RequestOptions): ApiPromise<GetImageSetMetadataResponse, Datastore.GetImageSetMetadataError>`
- **Wire**: `POST /datastore/{datastoreId}/imageSet/{imageSetId}/getImageSetMetadata`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetImageSetMetadataResponse`
- **Error**: `AmazonHealthimagingError` with `kind: "api"`, an instance of `Datastore.GetImageSetMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datastore.GetImageSetMetadataRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datastoreId` | `path` | `string` | yes |
| `imageSetId` | `path` | `string` | yes |
| `version` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetImageSetMetadataResponse` | `getImageSetMetadataResponseSchema` | `src/models/get-image-set-metadata-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listDatastores

- **Signature**: `listDatastores(request?: Datastore.ListDatastoresRequest, options?: RequestOptions): ApiPromise<ListDatastoresResponse, Datastore.ListDatastoresError>`
- **Wire**: `GET /datastore`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDatastoresResponse`
- **Error**: `AmazonHealthimagingError` with `kind: "api"`, an instance of `Datastore.ListDatastoresError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datastore.ListDatastoresRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datastoreStatus` | `query` | `DatastoreStatusListDatastores` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DatastoreStatusListDatastores` | `datastoreStatusListDatastoresSchema` | `src/models/datastore-status-list-datastores.ts` |
| `ListDatastoresResponse` | `listDatastoresResponseSchema` | `src/models/list-datastores-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listImageSetVersions

- **Signature**: `listImageSetVersions(request: Datastore.ListImageSetVersionsRequest, options?: RequestOptions): ApiPromise<ListImageSetVersionsResponse, Datastore.ListImageSetVersionsError>`
- **Wire**: `POST /datastore/{datastoreId}/imageSet/{imageSetId}/listImageSetVersions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListImageSetVersionsResponse`
- **Error**: `AmazonHealthimagingError` with `kind: "api"`, an instance of `Datastore.ListImageSetVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datastore.ListImageSetVersionsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datastoreId` | `path` | `string` | yes |
| `imageSetId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListImageSetVersionsResponse` | `listImageSetVersionsResponseSchema` | `src/models/list-image-set-versions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### searchImageSets

- **Signature**: `searchImageSets(request: Datastore.SearchImageSetsRequest, options?: RequestOptions): ApiPromise<SearchImageSetsResponse, Datastore.SearchImageSetsError>`
- **Wire**: `POST /datastore/{datastoreId}/searchImageSets`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchImageSetsResponse`
- **Error**: `AmazonHealthimagingError` with `kind: "api"`, an instance of `Datastore.SearchImageSetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datastore.SearchImageSetsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datastoreId` | `path` | `string` | yes |
| `maxResults` | `query` | `number` | no |
| `nextToken` | `query` | `string` | no |
| `body` | `body` | `SearchCriteria` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchCriteria` | `searchCriteriaSchema` | `src/models/search-criteria.ts` |
| `SearchImageSetsResponse` | `searchImageSetsResponseSchema` | `src/models/search-image-sets-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateImageSetMetadata

- **Signature**: `updateImageSetMetadata(request: Datastore.UpdateImageSetMetadataRequest, options?: RequestOptions): ApiPromise<UpdateImageSetMetadataResponse, Datastore.UpdateImageSetMetadataError>`
- **Wire**: `POST /datastore/{datastoreId}/imageSet/{imageSetId}/updateImageSetMetadata`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateImageSetMetadataResponse`
- **Error**: `AmazonHealthimagingError` with `kind: "api"`, an instance of `Datastore.UpdateImageSetMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Datastore.UpdateImageSetMetadataRequest` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datastoreId` | `path` | `string` | yes |
| `imageSetId` | `path` | `string` | yes |
| `latestVersion` | `query` | `string` | yes |
| `force` | `query` | `boolean` | no |
| `includeStudyImageSets` | `query` | `boolean` | no |
| `body` | `body` | `MetadataUpdates` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MetadataUpdates` | `metadataUpdatesSchema` | `src/models/metadata-updates.ts` |
| `UpdateImageSetMetadataResponse` | `updateImageSetMetadataResponseSchema` | `src/models/update-image-set-metadata-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

