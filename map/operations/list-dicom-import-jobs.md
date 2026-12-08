<!-- Generated file — do not edit; regenerated with the SDK. -->

# ListDicomImportJobs — operations

Accessor: `client.listDicomImportJobs` · Source: `src/resources/list-dicom-import-jobs.ts` · 1 operation · Request and error types: namespace `ListDicomImportJobs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-healthimaging`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listDicomImportJobs

- **Signature**: `listDicomImportJobs(request: ListDicomImportJobs.ListDicomImportJobsRequest, options?: RequestOptions): ApiPromise<ListDicomImportJobsResponse, ListDicomImportJobs.ListDicomImportJobsError>`
- **Wire**: `GET /listDICOMImportJobs/datastore/{datastoreId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDicomImportJobsResponse`
- **Error**: `AmazonHealthimagingError` with `kind: "api"`, an instance of `ListDicomImportJobs.ListDicomImportJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ListDicomImportJobs.ListDicomImportJobsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datastoreId` | `path` | `string` | yes |
| `jobStatus` | `query` | `JobStatusListDicomImportJobs` | no |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `JobStatusListDicomImportJobs` | `jobStatusListDicomImportJobsSchema` | `src/models/job-status-list-dicom-import-jobs.ts` |
| `ListDicomImportJobsResponse` | `listDicomImportJobsResponseSchema` | `src/models/list-dicom-import-jobs-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

