import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Datastore } from "./resources/datastore.js";
import { GetDicomImportJob } from "./resources/get-dicom-import-job.js";
import { ListDicomImportJobs } from "./resources/list-dicom-import-jobs.js";
import { StartDicomImportJob } from "./resources/start-dicom-import-job.js";
import { Tags } from "./resources/tags.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS Health Imaging. 12 operation(s).
 */
export class AmazonHealthimagingClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #datastore?: Datastore;
  #getDicomImportJob?: GetDicomImportJob;
  #listDicomImportJobs?: ListDicomImportJobs;
  #startDicomImportJob?: StartDicomImportJob;
  #tags?: Tags;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_HEALTHIMAGING_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonHealthimagingClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get datastore(): Datastore {
    return (this.#datastore ??= new Datastore(this.#rawClient, this.#servers, this.#auth));
  }

  get getDicomImportJob(): GetDicomImportJob {
    return (this.#getDicomImportJob ??= new GetDicomImportJob(this.#rawClient, this.#servers, this.#auth));
  }

  get listDicomImportJobs(): ListDicomImportJobs {
    return (this.#listDicomImportJobs ??= new ListDicomImportJobs(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get startDicomImportJob(): StartDicomImportJob {
    return (this.#startDicomImportJob ??= new StartDicomImportJob(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }
}
