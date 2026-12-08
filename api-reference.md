# Reference

> Source: [AmazonHealthimagingClient](src/client.ts)

## Datastore

> Source: [Datastore](src/resources/datastore.ts)

<details>
<summary><code>copyImageSet(request: Datastore.CopyImageSetRequest, options?: RequestOptions): ApiPromise&lt;CopyImageSetResponse, Datastore.CopyImageSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Copy an image set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datastore.copyImageSet({
    datastoreId: "some example string",
    sourceImageSetId: "some example string",
  });
  // TODO: Handle 'response' of type CopyImageSetResponse
} catch (err) {
  // TODO: Handle 'err' of type Datastore.CopyImageSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datastore
  .copyImageSet({ datastoreId: "some example string", sourceImageSetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CopyImageSetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>datastoreId</code> | <code>string</code> | The data store identifier. |
| <code>sourceImageSetId</code> | <code>string</code> | The source image set identifier. |
| <code>force?</code> | <code>boolean</code> | Providing this parameter will force completion of the CopyImageSet operation, even if there are inconsistent Patient, Study, and/or Series level metadata elements between the sourceImageSet and destinationImageSet. |
| <code>promoteToPrimary?</code> | <code>boolean</code> | Providing this parameter will configure the CopyImageSet operation to promote the given image set to the primary DICOM hierarchy. If successful, a new primary image set ID will be returned as the destination image set. |
| <code>body?</code> | <code>[CopyImageSetInformation](src/models/copy-image-set-information.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datastore.copyImageSet(request)`

- **OnSuccess**: <code>[CopyImageSetResponse](src/models/copy-image-set-response.ts)</code>
- **OnError**: throws <code>[Datastore.CopyImageSetError](src/resources/datastore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datastore.copyImageSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CopyImageSetResponse, Datastore.CopyImageSetError&gt;</code>, with `result.value` of type <code>[CopyImageSetResponse](src/models/copy-image-set-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthimagingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createDatastore(request?: Datastore.CreateDatastoreRequest, options?: RequestOptions): ApiPromise&lt;CreateDatastoreResponse, Datastore.CreateDatastoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a data store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datastore.createDatastore();
  // TODO: Handle 'response' of type CreateDatastoreResponse
} catch (err) {
  // TODO: Handle 'err' of type Datastore.CreateDatastoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datastore.createDatastore().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDatastoreResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DatastoreRequest](src/models/datastore-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datastore.createDatastore(request)`

- **OnSuccess**: <code>[CreateDatastoreResponse](src/models/create-datastore-response.ts)</code>
- **OnError**: throws <code>[Datastore.CreateDatastoreError](src/resources/datastore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datastore.createDatastore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDatastoreResponse, Datastore.CreateDatastoreError&gt;</code>, with `result.value` of type <code>[CreateDatastoreResponse](src/models/create-datastore-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthimagingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDatastore(request: Datastore.DeleteDatastoreRequest, options?: RequestOptions): ApiPromise&lt;DeleteDatastoreResponse, Datastore.DeleteDatastoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a data store. Before a data store can be deleted, you must first delete all image sets within it.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datastore.deleteDatastore({ datastoreId: "some example string" });
  // TODO: Handle 'response' of type DeleteDatastoreResponse
} catch (err) {
  // TODO: Handle 'err' of type Datastore.DeleteDatastoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datastore.deleteDatastore({ datastoreId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteDatastoreResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>datastoreId</code> | <code>string</code> | The data store identifier. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datastore.deleteDatastore(request)`

- **OnSuccess**: <code>[DeleteDatastoreResponse](src/models/delete-datastore-response.ts)</code>
- **OnError**: throws <code>[Datastore.DeleteDatastoreError](src/resources/datastore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datastore.deleteDatastore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteDatastoreResponse, Datastore.DeleteDatastoreError&gt;</code>, with `result.value` of type <code>[DeleteDatastoreResponse](src/models/delete-datastore-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthimagingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteImageSet(request: Datastore.DeleteImageSetRequest, options?: RequestOptions): ApiPromise&lt;DeleteImageSetResponse, Datastore.DeleteImageSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an image set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datastore.deleteImageSet({
    datastoreId: "some example string",
    imageSetId: "some example string",
  });
  // TODO: Handle 'response' of type DeleteImageSetResponse
} catch (err) {
  // TODO: Handle 'err' of type Datastore.DeleteImageSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datastore
  .deleteImageSet({ datastoreId: "some example string", imageSetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteImageSetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>datastoreId</code> | <code>string</code> | The data store identifier. |
| <code>imageSetId</code> | <code>string</code> | The image set identifier. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datastore.deleteImageSet(request)`

- **OnSuccess**: <code>[DeleteImageSetResponse](src/models/delete-image-set-response.ts)</code>
- **OnError**: throws <code>[Datastore.DeleteImageSetError](src/resources/datastore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datastore.deleteImageSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteImageSetResponse, Datastore.DeleteImageSetError&gt;</code>, with `result.value` of type <code>[DeleteImageSetResponse](src/models/delete-image-set-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthimagingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDatastore(request: Datastore.GetDatastoreRequest, options?: RequestOptions): ApiPromise&lt;GetDatastoreResponse, Datastore.GetDatastoreError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get data store properties.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datastore.getDatastore({ datastoreId: "some example string" });
  // TODO: Handle 'response' of type GetDatastoreResponse
} catch (err) {
  // TODO: Handle 'err' of type Datastore.GetDatastoreError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datastore.getDatastore({ datastoreId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDatastoreResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>datastoreId</code> | <code>string</code> | The data store identifier. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datastore.getDatastore(request)`

- **OnSuccess**: <code>[GetDatastoreResponse](src/models/get-datastore-response.ts)</code>
- **OnError**: throws <code>[Datastore.GetDatastoreError](src/resources/datastore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datastore.getDatastore(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDatastoreResponse, Datastore.GetDatastoreError&gt;</code>, with `result.value` of type <code>[GetDatastoreResponse](src/models/get-datastore-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthimagingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getImageFrame(request: Datastore.GetImageFrameRequest, options?: RequestOptions): ApiPromise&lt;GetImageFrameResponse, Datastore.GetImageFrameError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get an image frame (pixel data) for an image set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datastore.getImageFrame({
    datastoreId: "some example string",
    imageSetId: "some example string",
  });
  // TODO: Handle 'response' of type GetImageFrameResponse
} catch (err) {
  // TODO: Handle 'err' of type Datastore.GetImageFrameError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datastore
  .getImageFrame({ datastoreId: "some example string", imageSetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetImageFrameResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>datastoreId</code> | <code>string</code> | The data store identifier. |
| <code>imageSetId</code> | <code>string</code> | The image set identifier. |
| <code>body?</code> | <code>[ImageFrameInformation](src/models/image-frame-information.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datastore.getImageFrame(request)`

- **OnSuccess**: <code>[GetImageFrameResponse](src/models/get-image-frame-response.ts)</code>
- **OnError**: throws <code>[Datastore.GetImageFrameError](src/resources/datastore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datastore.getImageFrame(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetImageFrameResponse, Datastore.GetImageFrameError&gt;</code>, with `result.value` of type <code>[GetImageFrameResponse](src/models/get-image-frame-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthimagingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getImageSet(request: Datastore.GetImageSetRequest, options?: RequestOptions): ApiPromise&lt;GetImageSetResponse, Datastore.GetImageSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get image set properties.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datastore.getImageSet({
    datastoreId: "some example string",
    imageSetId: "some example string",
  });
  // TODO: Handle 'response' of type GetImageSetResponse
} catch (err) {
  // TODO: Handle 'err' of type Datastore.GetImageSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datastore
  .getImageSet({ datastoreId: "some example string", imageSetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetImageSetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>datastoreId</code> | <code>string</code> | The data store identifier. |
| <code>imageSetId</code> | <code>string</code> | The image set identifier. |
| <code>version?</code> | <code>string</code> | The image set version identifier. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datastore.getImageSet(request)`

- **OnSuccess**: <code>[GetImageSetResponse](src/models/get-image-set-response.ts)</code>
- **OnError**: throws <code>[Datastore.GetImageSetError](src/resources/datastore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datastore.getImageSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetImageSetResponse, Datastore.GetImageSetError&gt;</code>, with `result.value` of type <code>[GetImageSetResponse](src/models/get-image-set-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthimagingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getImageSetMetadata(request: Datastore.GetImageSetMetadataRequest, options?: RequestOptions): ApiPromise&lt;GetImageSetMetadataResponse, Datastore.GetImageSetMetadataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get metadata attributes for an image set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datastore.getImageSetMetadata({
    datastoreId: "some example string",
    imageSetId: "some example string",
  });
  // TODO: Handle 'response' of type GetImageSetMetadataResponse
} catch (err) {
  // TODO: Handle 'err' of type Datastore.GetImageSetMetadataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datastore
  .getImageSetMetadata({ datastoreId: "some example string", imageSetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetImageSetMetadataResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>datastoreId</code> | <code>string</code> | The data store identifier. |
| <code>imageSetId</code> | <code>string</code> | The image set identifier. |
| <code>version?</code> | <code>string</code> | The image set version identifier. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datastore.getImageSetMetadata(request)`

- **OnSuccess**: <code>[GetImageSetMetadataResponse](src/models/get-image-set-metadata-response.ts)</code>
- **OnError**: throws <code>[Datastore.GetImageSetMetadataError](src/resources/datastore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datastore.getImageSetMetadata(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetImageSetMetadataResponse, Datastore.GetImageSetMetadataError&gt;</code>, with `result.value` of type <code>[GetImageSetMetadataResponse](src/models/get-image-set-metadata-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthimagingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDatastores(request?: Datastore.ListDatastoresRequest, options?: RequestOptions): ApiPromise&lt;ListDatastoresResponse, Datastore.ListDatastoresError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List data stores.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datastore.listDatastores();
  // TODO: Handle 'response' of type ListDatastoresResponse
} catch (err) {
  // TODO: Handle 'err' of type Datastore.ListDatastoresError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datastore.listDatastores().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDatastoresResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>datastoreStatus?</code> | <code>[DatastoreStatusListDatastores](src/models/datastore-status-list-datastores.ts)</code> | The data store status. |
| <code>nextToken?</code> | <code>string</code> | The pagination token used to request the list of data stores on the next page. |
| <code>maxResults?</code> | <code>number</code> | Valid Range: Minimum value of 1. Maximum value of 50. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datastore.listDatastores(request)`

- **OnSuccess**: <code>[ListDatastoresResponse](src/models/list-datastores-response.ts)</code>
- **OnError**: throws <code>[Datastore.ListDatastoresError](src/resources/datastore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datastore.listDatastores(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDatastoresResponse, Datastore.ListDatastoresError&gt;</code>, with `result.value` of type <code>[ListDatastoresResponse](src/models/list-datastores-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthimagingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listImageSetVersions(request: Datastore.ListImageSetVersionsRequest, options?: RequestOptions): ApiPromise&lt;ListImageSetVersionsResponse, Datastore.ListImageSetVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List image set versions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datastore.listImageSetVersions({
    datastoreId: "some example string",
    imageSetId: "some example string",
  });
  // TODO: Handle 'response' of type ListImageSetVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Datastore.ListImageSetVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datastore
  .listImageSetVersions({ datastoreId: "some example string", imageSetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListImageSetVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>datastoreId</code> | <code>string</code> | The data store identifier. |
| <code>imageSetId</code> | <code>string</code> | The image set identifier. |
| <code>nextToken?</code> | <code>string</code> | The pagination token used to request the list of image set versions on the next page. |
| <code>maxResults?</code> | <code>number</code> | The max results count. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datastore.listImageSetVersions(request)`

- **OnSuccess**: <code>[ListImageSetVersionsResponse](src/models/list-image-set-versions-response.ts)</code>
- **OnError**: throws <code>[Datastore.ListImageSetVersionsError](src/resources/datastore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datastore.listImageSetVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListImageSetVersionsResponse, Datastore.ListImageSetVersionsError&gt;</code>, with `result.value` of type <code>[ListImageSetVersionsResponse](src/models/list-image-set-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthimagingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchImageSets(request: Datastore.SearchImageSetsRequest, options?: RequestOptions): ApiPromise&lt;SearchImageSetsResponse, Datastore.SearchImageSetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Search image sets based on defined input attributes. SearchImageSets accepts a single search query parameter and returns a paginated response of all image sets that have the matching criteria. All date range queries must be input as (lowerBound, upperBound). By default, SearchImageSets uses the updatedAt field for sorting in descending order from newest to oldest.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datastore.searchImageSets({ datastoreId: "some example string" });
  // TODO: Handle 'response' of type SearchImageSetsResponse
} catch (err) {
  // TODO: Handle 'err' of type Datastore.SearchImageSetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datastore.searchImageSets({ datastoreId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SearchImageSetsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>datastoreId</code> | <code>string</code> | The identifier of the data store where the image sets reside. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results that can be returned in a search. |
| <code>nextToken?</code> | <code>string</code> | The token used for pagination of results returned in the response. Use the token returned from the previous request to continue results where the previous request ended. |
| <code>body?</code> | <code>[SearchCriteria](src/models/search-criteria.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datastore.searchImageSets(request)`

- **OnSuccess**: <code>[SearchImageSetsResponse](src/models/search-image-sets-response.ts)</code>
- **OnError**: throws <code>[Datastore.SearchImageSetsError](src/resources/datastore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datastore.searchImageSets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SearchImageSetsResponse, Datastore.SearchImageSetsError&gt;</code>, with `result.value` of type <code>[SearchImageSetsResponse](src/models/search-image-sets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthimagingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateImageSetMetadata(request: Datastore.UpdateImageSetMetadataRequest, options?: RequestOptions): ApiPromise&lt;UpdateImageSetMetadataResponse, Datastore.UpdateImageSetMetadataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update image set metadata attributes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datastore.updateImageSetMetadata({
    datastoreId: "some example string",
    imageSetId: "some example string",
    latestVersion: "some example string",
  });
  // TODO: Handle 'response' of type UpdateImageSetMetadataResponse
} catch (err) {
  // TODO: Handle 'err' of type Datastore.UpdateImageSetMetadataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datastore
  .updateImageSetMetadata({
    datastoreId: "some example string",
    imageSetId: "some example string",
    latestVersion: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateImageSetMetadataResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>datastoreId</code> | <code>string</code> | The data store identifier. |
| <code>imageSetId</code> | <code>string</code> | The image set identifier. |
| <code>latestVersion</code> | <code>string</code> | The latest image set version identifier. |
| <code>force?</code> | <code>boolean</code> | Setting this flag will force the UpdateImageSetMetadata operation for the following attributes: Tag.StudyInstanceUID, Tag.SeriesInstanceUID, Tag.SOPInstanceUID, and Tag.StudyID Adding, removing, or updating private tags for an individual SOP Instance |
| <code>includeStudyImageSets?</code> | <code>boolean</code> | Flag to apply the metadata updates to all image sets in the same Study as the requested image set ID. |
| <code>body?</code> | <code>[MetadataUpdates](src/models/metadata-updates.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datastore.updateImageSetMetadata(request)`

- **OnSuccess**: <code>[UpdateImageSetMetadataResponse](src/models/update-image-set-metadata-response.ts)</code>
- **OnError**: throws <code>[Datastore.UpdateImageSetMetadataError](src/resources/datastore.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datastore.updateImageSetMetadata(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateImageSetMetadataResponse, Datastore.UpdateImageSetMetadataError&gt;</code>, with `result.value` of type <code>[UpdateImageSetMetadataResponse](src/models/update-image-set-metadata-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthimagingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## GetDicomImportJob

> Source: [GetDicomImportJob](src/resources/get-dicom-import-job.ts)

<details>
<summary><code>getDicomImportJob(request: GetDicomImportJob.GetDicomImportJobRequest, options?: RequestOptions): ApiPromise&lt;GetDicomImportJobResponse, GetDicomImportJob.GetDicomImportJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the import job properties to learn more about the job or job progress. The jobStatus refers to the execution of the import job. Therefore, an import job can return a jobStatus as COMPLETED even if validation issues are discovered during the import process. If a jobStatus returns as COMPLETED, we still recommend you review the output manifests written to S3, as they provide details on the success or failure of individual P10 object imports.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.getDicomImportJob.getDicomImportJob({
    datastoreId: "some example string",
    jobId: "some example string",
  });
  // TODO: Handle 'response' of type GetDicomImportJobResponse
} catch (err) {
  // TODO: Handle 'err' of type GetDicomImportJob.GetDicomImportJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.getDicomImportJob
  .getDicomImportJob({ datastoreId: "some example string", jobId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDicomImportJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>datastoreId</code> | <code>string</code> | The data store identifier. |
| <code>jobId</code> | <code>string</code> | The import job identifier. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getDicomImportJob.getDicomImportJob(request)`

- **OnSuccess**: <code>[GetDicomImportJobResponse](src/models/get-dicom-import-job-response.ts)</code>
- **OnError**: throws <code>[GetDicomImportJob.GetDicomImportJobError](src/resources/get-dicom-import-job.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getDicomImportJob.getDicomImportJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDicomImportJobResponse, GetDicomImportJob.GetDicomImportJobError&gt;</code>, with `result.value` of type <code>[GetDicomImportJobResponse](src/models/get-dicom-import-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthimagingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ListDicomImportJobs

> Source: [ListDicomImportJobs](src/resources/list-dicom-import-jobs.ts)

<details>
<summary><code>listDicomImportJobs(request: ListDicomImportJobs.ListDicomImportJobsRequest, options?: RequestOptions): ApiPromise&lt;ListDicomImportJobsResponse, ListDicomImportJobs.ListDicomImportJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List import jobs created for a specific data store.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listDicomImportJobs.listDicomImportJobs({
    datastoreId: "some example string",
  });
  // TODO: Handle 'response' of type ListDicomImportJobsResponse
} catch (err) {
  // TODO: Handle 'err' of type ListDicomImportJobs.ListDicomImportJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listDicomImportJobs
  .listDicomImportJobs({ datastoreId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDicomImportJobsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>datastoreId</code> | <code>string</code> | The data store identifier. |
| <code>jobStatus?</code> | <code>[JobStatusListDicomImportJobs](src/models/job-status-list-dicom-import-jobs.ts)</code> | The filters for listing import jobs based on status. |
| <code>nextToken?</code> | <code>string</code> | The pagination token used to request the list of import jobs on the next page. |
| <code>maxResults?</code> | <code>number</code> | The max results count. The upper bound is determined by load testing. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listDicomImportJobs.listDicomImportJobs(request)`

- **OnSuccess**: <code>[ListDicomImportJobsResponse](src/models/list-dicom-import-jobs-response.ts)</code>
- **OnError**: throws <code>[ListDicomImportJobs.ListDicomImportJobsError](src/resources/list-dicom-import-jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listDicomImportJobs.listDicomImportJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDicomImportJobsResponse, ListDicomImportJobs.ListDicomImportJobsError&gt;</code>, with `result.value` of type <code>[ListDicomImportJobsResponse](src/models/list-dicom-import-jobs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthimagingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## StartDicomImportJob

> Source: [StartDicomImportJob](src/resources/start-dicom-import-job.ts)

<details>
<summary><code>startDicomImportJob(request: StartDicomImportJob.StartDicomImportJobRequest, options?: RequestOptions): ApiPromise&lt;StartDicomImportJobResponse, StartDicomImportJob.StartDicomImportJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Start importing bulk data into an ACTIVE data store. The import job imports DICOM P10 files or enhances existing DICOM files with JSON metadata. The importConfiguration parameter specifies the import type. The data is found in the S3 prefix specified by the inputS3Uri parameter. The import job stores processing results in the file specified by the outputS3Uri parameter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.startDicomImportJob.startDicomImportJob({
    datastoreId: "some example string",
  });
  // TODO: Handle 'response' of type StartDicomImportJobResponse
} catch (err) {
  // TODO: Handle 'err' of type StartDicomImportJob.StartDicomImportJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.startDicomImportJob
  .startDicomImportJob({ datastoreId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartDicomImportJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>datastoreId</code> | <code>string</code> | The data store identifier. |
| <code>body?</code> | <code>[StartDicomImportJobDatastoreRequest](src/models/start-dicom-import-job-datastore-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.startDicomImportJob.startDicomImportJob(request)`

- **OnSuccess**: <code>[StartDicomImportJobResponse](src/models/start-dicom-import-job-response.ts)</code>
- **OnError**: throws <code>[StartDicomImportJob.StartDicomImportJobError](src/resources/start-dicom-import-job.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.startDicomImportJob.startDicomImportJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartDicomImportJobResponse, StartDicomImportJob.StartDicomImportJobError&gt;</code>, with `result.value` of type <code>[StartDicomImportJobResponse](src/models/start-dicom-import-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthimagingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all tags associated with a medical imaging resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the medical imaging resource to list tags for. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthimagingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a user-specifed key and value tag to a medical imaging resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the medical imaging resource that tags are being added to. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthimagingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes tags from a medical imaging resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the medical imaging resource that tags are being removed from. |
| <code>tagKeys</code> | <code>string[]</code> | The keys for the tags to be removed from the medical imaging resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonHealthimagingError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

