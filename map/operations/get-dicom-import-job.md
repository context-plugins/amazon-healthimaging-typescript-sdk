<!-- Generated file — do not edit; regenerated with the SDK. -->

# GetDicomImportJob — operations

Accessor: `client.getDicomImportJob` · Source: `src/resources/get-dicom-import-job.ts` · 1 operation · Request and error types: namespace `GetDicomImportJob`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-healthimaging`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getDicomImportJob

- **Signature**: `getDicomImportJob(request: GetDicomImportJob.GetDicomImportJobRequest, options?: RequestOptions): ApiPromise<GetDicomImportJobResponse, GetDicomImportJob.GetDicomImportJobError>`
- **Wire**: `GET /getDICOMImportJob/datastore/{datastoreId}/job/{jobId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDicomImportJobResponse`
- **Error**: `AmazonHealthimagingError` with `kind: "api"`, an instance of `GetDicomImportJob.GetDicomImportJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GetDicomImportJob.GetDicomImportJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datastoreId` | `path` | `string` | yes |
| `jobId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDicomImportJobResponse` | `getDicomImportJobResponseSchema` | `src/models/get-dicom-import-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

