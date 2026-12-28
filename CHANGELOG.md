# Changelog

### Unreleased

**Bug Fixes**

- Absolute references whose host name or path segments contain `-`, `_` or `~`
  (for example `https://fhir-open.cerner.com/r4/<tenant>/Patient/1234`) are no
  longer rejected by `splitReference()` and `client.resolve()` with
  "is not a recognized FHIR reference". Reported in
  [#229](https://github.com/Vermonster/fhir-kit-client/pull/229).

**Improvements**

- CommonJS consumers can now `require('fhir-kit-client')` on Node 20.19+,
  22.12+ and 24+ through the `module-sync` export condition. Reported in
  [#220](https://github.com/Vermonster/fhir-kit-client/issues/220).
- The `exports` map lists the `types` condition first, and `main` points at the
  same entry point as `exports` ([#230](https://github.com/Vermonster/fhir-kit-client/pull/230)).
- Documentation now matches the package: Node 20+ is the minimum (not 18+),
  the runtime dependency list is complete, links point at `main` instead of
  the removed `master` branch, and the contributing guide uses `npm` and the
  Vitest inspector flags.
- Dependency refresh with no known vulnerabilities for the library or the
  example apps (`npm audit` / `yarn audit`): dev tooling updated to the latest
  in-range versions, `minimatch` pinned to 11.x under typedoc through an npm
  override, and the example apps moved to Express 4.22 so their lockfiles
  resolve patched `body-parser`, `proxy-addr`, `qs`, `jws`, `lodash`, `bn.js`
  and `joi`. The only remaining advisory is a low-severity, unfixable report
  against `elliptic` in the cds-hooks example.

### 2.0.3

**Bug Fixes**

- Per-request `fetch` options (e.g. `keepalive`, `redirect`, `mode`) are now
  forwarded to the underlying `RequestInit`, allowing callers to override the
  library defaults on a single call. Previously `keepalive: true` was hardcoded
  after `baseRequestOptions`, making large request bodies (>64 KiB) fail with
  `TypeError: failed to fetch` because the Fetch spec caps `keepalive`
  request bodies at 64 KiB. Reported in [#215](https://github.com/Vermonster/fhir-kit-client/issues/215).

### 2.0.2

**Bug Fixes**

- Fixed `async requestSigner` API, thanks @adamkecskes-bene

### 2.0.1

**Bug Fixes**

- Fixed `TypeError: RequestInit: Expected signal to be an instance of AbortSignal` on Node 24+ when passing an `AbortSignal` from a polyfill such as `node-abort-controller`. A new `SignalLike` structural interface is accepted everywhere a signal is expected, and a `normalizeSignal` helper bridges any non-native signal to a native `AbortController` before it reaches the `Request` constructor.
- Fixed `update()` silently sending `PUT ResourceType/undefined` when called without either `id` or `searchParams`. It now throws `'update requires either id or searchParams'`.

**Improvements**

- `smartAuthMetadata()` now uses `Promise.any()` instead of a manual `FetchQueue` + `Promise` constructor, simplifying the race-and-cancel logic considerably. `fetch-queue.ts` and the `FetchQueue`/`FetchJob` classes have been removed.
- `HttpClient` agent cache moved from module-level singleton to per-instance, eliminating hidden shared state between client instances.
- `SignalLike` is now part of the public API (exported from the package root).
- 32 new tests covering `validResourceType`, `createQueryString`, `HttpClient.expandUrl`, `resourceType` validation on all mutating methods, `update()` guard conditions, `smartAuthMetadata` all-endpoints-fail path, and `authFromWellKnown` `registerUrl`.

### 2.0.0

**Breaking Changes**

- **Full TypeScript rewrite**: the package is now native ESM TypeScript. CommonJS `require()` is no longer supported.
- `PatchParams.JSONPatch` renamed to `PatchParams.jsonPatch` (camelCase consistency).
- Node.js ≥ 18 required.
- All imports must use the `.js` extension (ESM resolution).

**New Features**

- Native TypeScript source — no separate `@types/fhir-kit-client` package needed.
- Full type definitions for all public APIs (`Client`, `CapabilityTool`, request/response params).
- New exports: `splitReference`, `SplitReference`, `SupportForParams`, `CapabilityWhere`.
- Comprehensive JSDoc on all public `Client` and `CapabilityTool` methods (including `@param`, `@returns`, `@throws`, `@example`).
- `HttpMethod` union type used throughout for stricter method typing.
- `FetchQueue.numJobs` is now a getter (eliminates mutable state).
- Biome added as formatter and linter; ESLint removed.

**Documentation**

- README fully rewritten with TypeScript examples.
- Added examples using `@types/fhir` and `@reasonhealth/fhir-zod` for FHIR resource typing.
- New examples directory with standalone ESM examples.

**CI/CD**

- Updated to `actions/checkout@v4` and `actions/setup-node@v4`.
- Switched from yarn to npm; test matrix covers Node 20 and 22.
- CI now runs `typecheck`, `build`, `format:check`, and `lint` steps.

---

### 1.9.2
- Fix problem with typescript httpFor
- Update node LTS requirement

### 1.9.1
- Use node-abort-controller due to a problem with CRA (Create React App) 5+
- Update dependencies

### 1.9.0
- Update dependencies
- Add support for conditional update

### 1.8.1
- Address potential URL injection
- Update typescript definitions

### 1.8.0
- Add support for per-request signing (used by AWS HealthLake) thanks @ericfuxealth and @sdhakal-xealth!
- Export CapabilityTool
- Officially drop support for Node 10

### 1.7.2
- Security updates

### 1.7.1
- Fix a few problems with typescript definitions
- Change to GH actions
- Allow for longer FHIR ids (some systems use ids over 64)

### 1.7.0
- Downgrade debug so it works in old IE (for Epic and other citrix-based EHRs)

### 1.6.8
- Fix typescript interface for smart metadata

### 1.6.6 / 7 (re-tagged due to error)
- Introduce typescript support
- A few library version bumps

### 1.6.5
- Minor updates

### 1.6.4
- Update to use correct mime-type (thanks @oliveregger)
- Update examples (human name)(thanks @oliveregger)

### 1.6.3
- Fixed logging headers (thanks @jpnarkinsky and @awatson1978)
- Updates SMART auth to not use set headers the deprecated way
- Remove flatted

### 1.6.2
- Add new client.request method to create request directly
- Fix a bug where console.dir was not working with react native. NOTE: We will
  finally remove deprecation warnings and migrate to the new API in 1.7.0.
- Update a dep in the examples

### 1.6.1
- Fix a bug with headers when calling smart auth

### 1.6.0
- Add support for .well-known (fetching SMART URIs)

### 1.5.3
- Remove require url, as we are on node 10+ now

### 1.5.2
- Add content-type default header if missing (fixes #129)
- Update dependencies

### 1.5.1
- Add support for operations

### 1.5.0
- Drop support for node 8
- Remove universal-url
- Update dependencies

### 1.4.2
- Update README

### 1.4.1
- Update dependencies to address audit

### 1.4.0
- Replace request with cross-fetch for better client support
- Update npm packages
- Update server example output
- Refactor HttpClient
- Add test for minimial response
- Add test for setting TLS options (key, cert)
- Fix code coverage tool
- Better KeepAlive support
- NOTE: Breaking Change: replaced `Client.requestFor()` function for accessing
  raw HTTP objects with `Client.httpFor()` which returns an object containing
  both the request and the response.

### 1.3.0 (June 12, 2019)
- Add requestOptions (can be used to set cert/key/ca, etc) (thanks @sulkaharo)
- Expose the raw http response object (thanks @sulkaharo)
- Add support for POST searches
- Fix null pointer exception (thanks @yinzara )

### 1.2.4 (May 9, 2019)
- Use `request` errors to avoid throwing errors with no message ([#99](https://github.com/Vermonster/fhir-kit-client/issues/99))

### 1.2.3 (Apr. 15, 2019)
- Refactor parameters to replace `headers` with `options`. Use of the `headers`
  parameter is now DEPRECATED.

  Old style (DEPRECATED):
  ```
  client.read({
    resourceType: 'Patient',
    id: '123',
    headers: { CustomHeader: 'ABC' }
  });
  ```
  New style:
  ```
  client.read({
    resourceType: 'Patient',
    id: '123',
    options: { headers: { CustomHeader: 'ABC' } }
  })
  ```

### 1.2.2 (Feb. 22, 2019)
- Improve error handling in `search` method

### 1.2.1 (Feb. 14, 2019)
- Add missing `request` dependency

### 1.2.0 (Jan. 16, 2019)
- Keep connections alive ([#82](https://github.com/Vermonster/fhir-kit-client/issues/82))
- Support repeated query parameters ([#87](https://github.com/Vermonster/fhir-kit-client/issues/87))

### 1.1.0 (Jan. 16, 2019)
- Add R4 support ([#77](https://github.com/Vermonster/fhir-kit-client/issues/77))
- Fix broken examples ([#79](https://github.com/Vermonster/fhir-kit-client/issues/79))

### 1.0.0 (Dec. 21, 2018)

- Fixed bug handling request errors ([#72](https://github.com/Vermonster/fhir-kit-client/issues/72))
- **Breaking Change:** Throw an error if a client's `baseUrl` is blank ([#73](https://github.com/Vermonster/fhir-kit-client/issues/73))
- Add the ability to add custom headers to a request ([#74](https://github.com/Vermonster/fhir-kit-client/issues/74))
