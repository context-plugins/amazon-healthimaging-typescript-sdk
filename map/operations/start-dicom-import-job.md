<!-- Generated file — do not edit; regenerated with the SDK. -->

# StartDicomImportJob — operations

Accessor: `client.startDicomImportJob` · Source: `src/resources/start-dicom-import-job.ts` · 1 operation · Request and error types: namespace `StartDicomImportJob`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-healthimaging`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### startDicomImportJob

- **Signature**: `startDicomImportJob(request: StartDicomImportJob.StartDicomImportJobRequest, options?: RequestOptions): ApiPromise<StartDicomImportJobResponse, StartDicomImportJob.StartDicomImportJobError>`
- **Wire**: `POST /startDICOMImportJob/datastore/{datastoreId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartDicomImportJobResponse`
- **Error**: `AmazonHealthimagingError` with `kind: "api"`, an instance of `StartDicomImportJob.StartDicomImportJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StartDicomImportJob.StartDicomImportJobRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `datastoreId` | `path` | `string` | yes |
| `body` | `body` | `StartDicomImportJobDatastoreRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StartDicomImportJobDatastoreRequest` | `startDicomImportJobDatastoreRequestSchema` | `src/models/start-dicom-import-job-datastore-request.ts` |
| `StartDicomImportJobResponse` | `startDicomImportJobResponseSchema` | `src/models/start-dicom-import-job-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

