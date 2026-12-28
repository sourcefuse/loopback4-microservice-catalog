# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 0.12.0 (2026-12-22)

* feat(core)!: move to loopback 8, typescript 7 and node 26 (#2676) ([63115c5](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/63115c5)), closes [#2676](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2676) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675)
* fix(deps): resolve npm audit failures from new tar, glob and unzipper advisories (#2674) ([759848f](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/759848f)), closes [#2674](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2674) [#2673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2673) [#2673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2673) [#2673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2673)


### BREAKING CHANGE

* Yes
* Yes

* chore(sandbox): move the examples to loopback 8, typescript 7 and node 26

- move every sandbox example to loopback 8 and the new extension majors
- build with @loopback/build 13 (typescript 7); typescript is now the
  typescript 6 alias for eslint
- nestjs example: set rootDir, node10 resolution and node/jest types, and
  drop baseUrl, as typescript 6 changes those defaults
- auth-ms-basic example: import AuthenticateErrorKeys from the
  @sourceloop/core root instead of its src folder
- oauth example: drop eslint-disable comments the new config reports as
  unused
* Yes

* ci: run checks on node 22, 24 and 26

- add node 26 to the main and audit workflow matrices
* Yes

* feat(audit-service): move to loopback 8, typescript 7 and node 26

- move to loopback 8: core 8, repository, boot, context and
  rest-explorer 9, rest 16, openapi-v3 12, testlab 9, eslint-config 17
- move to loopback4-authentication 15, loopback4-authorization 10,
  loopback4-soft-delete 13 and @sourceloop/audit-log 11
- build with @loopback/build 13 (typescript 7); typescript is now the
  typescript 6 alias for eslint
- support node 22, 24 and 26 in engines; @types/node 22
- make @loopback/sequelize a regular dependency so node 26 installs it
  (0.8.12 lists engines up to node 24, so npm skipped it as an optional
  dependency and the service failed to load)
- type the test logger from ILogger instead of a deep import that the
  @sourceloop/core exports block
* Yes

* feat(authentication-service): move to loopback 8, typescript 7 and node 26

- move to loopback 8: core 8, repository, boot, context and
  rest-explorer 9, rest 16, openapi-v3 12, testlab 9, eslint-config 17
- move to loopback4-authentication 15, loopback4-authorization 10 and
  loopback4-soft-delete 13
- build with @loopback/build 13 (typescript 7); typescript is now the
  typescript 6 alias for eslint
- support node 22, 24 and 26 in engines; @types/node 22
- make @loopback/sequelize a regular dependency so node 26 installs it
  (0.8.12 lists engines up to node 24, so npm skipped it as an optional
  dependency and the service failed to load)
* Yes

* feat(bpmn-service): move to loopback 8, typescript 7 and node 26

- move to loopback 8: core 8, repository, boot, context and
  rest-explorer 9, rest 16, openapi-v3 12, testlab 9, eslint-config 17
- move to loopback4-authentication 15, loopback4-authorization 10 and
  loopback4-soft-delete 13
- build with @loopback/build 13 (typescript 7); typescript is now the
  typescript 6 alias for eslint
- support node 22, 24 and 26 in engines; @types/node 22
- make @loopback/sequelize a regular dependency so node 26 installs it
  (0.8.12 lists engines up to node 24, so npm skipped it as an optional
  dependency and the service failed to load)
* Yes

* feat(chat-service): move to loopback 8, typescript 7 and node 26

- move to loopback 8: core 8, repository, boot, context and
  rest-explorer 9, rest 16, openapi-v3 12, testlab 9, eslint-config 17
- move to loopback4-authentication 15, loopback4-authorization 10 and
  loopback4-soft-delete 13
- build with @loopback/build 13 (typescript 7); typescript is now the
  typescript 6 alias for eslint
- support node 22, 24 and 26 in engines; @types/node 22
- make @loopback/sequelize a regular dependency so node 26 installs it
  (0.8.12 lists engines up to node 24, so npm skipped it as an optional
  dependency and the service failed to load)
- add migration.js to .eslintignore; typescript-eslint 8 cannot parse
  javascript outside the typescript project
* Yes

* feat(cli): add loopback 8 overrides to generated projects

- add the core, repository, rest, boot and context overrides to the
  scaffolded monorepo package.json so generated services install without
  ERESOLVE against @loopback/sequelize and the loopback 8 extensions
- pin @typescript/native 7 next to @loopback/build in generated projects,
  like the catalog, so the project controls its typescript 7 version
- add the typescript 6 alias to the scaffolded root so eslint loads it
  instead of the typescript 4 that commitlint 16 hoists
- generate project tsconfig files with bundler resolution, node and mocha
  types and strict off, as typescript 6/7 change those defaults
- test the template dependency table and the scaffold overrides
* Yes

* feat(core): move to loopback 8, typescript 7 and node 26

- compile with the typescript 7 native compiler through @loopback/build 13
  (@typescript/native), keeping the typescript 6 api for eslint and typedoc
- move the root and packages to loopback 8: core 8, repository, boot, context and
  rest-explorer 9, rest 16, openapi-v3 12, testlab 9, eslint-config 17
- move the extensions to their new majors: helmet 10 is on loopback 8;
  loopback4-authentication 15, authorization 10, soft-delete 13,
  ratelimiter 10, notifications 12, dynamic-datasource 4, audit-log 11 and
  vault 10 are built for typescript 7 and node 26 but still peer loopback 7
- document the consumer overrides in the root and core readmes
- support node 22, 24 and 26 in engines; @types/node 22
- add range-keyed root overrides for core, repository, rest, boot and
  context so @loopback/sequelize and the extensions share one copy
- override @sourceloop/core under @sourceloop/audit-log 11 so it keeps
  resolving to the workspace package after the major bump
- override yargs 17.7.2 under allow-scripts, which node 26 cannot load
- fix the build and lint errors raised by typescript 6/7 and the new
  eslint config: explicit rootDir and bundler resolution where needed,
  root imports instead of deep imports blocked by exports, i18n type
  references kept in the core declarations, nullish assignment and
  catch bindings
- build the cli manifest and readme without ts-node (OCLIF_TS_NODE=0)
- move the cli template dependency table to the loopback 8 releases and
  the next @sourceloop majors, and add @typescript/native 7 to it
- relock with npm 10; npm ci passes on npm 10 and npm 11
* Yes

* feat(feature-toggle-service): move to loopback 8, typescript 7 and node 26

- move to loopback 8: core 8, repository, boot, context and
  rest-explorer 9, rest 16, openapi-v3 12, testlab 9, eslint-config 17
- move to loopback4-authentication 15, loopback4-authorization 10 and
  loopback4-soft-delete 13
- build with @loopback/build 13 (typescript 7); typescript is now the
  typescript 6 alias for eslint
- support node 22, 24 and 26 in engines; @types/node 22
* Yes

* feat(in-mail-service): move to loopback 8, typescript 7 and node 26

- move to loopback 8: core 8, repository, boot, context and
  rest-explorer 9, rest 16, openapi-v3 12, testlab 9, eslint-config 17
- move to loopback4-authentication 15, loopback4-authorization 10 and
  loopback4-soft-delete 13
- build with @loopback/build 13 (typescript 7); typescript is now the
  typescript 6 alias for eslint
- support node 22, 24 and 26 in engines; @types/node 22
- use call-style should assertions in the controller tests instead of
  property assertions behind eslint-disable comments
* Yes

* feat(notification-service): move to loopback 8, typescript 7 and node 26

- move to loopback 8: core 8, repository, boot, context and
  rest-explorer 9, rest 16, openapi-v3 12, testlab 9, eslint-config 17
- move to loopback4-authentication 15, loopback4-authorization 10,
  loopback4-soft-delete 13 and loopback4-notifications 12
- build with @loopback/build 13 (typescript 7); typescript is now the
  typescript 6 alias for eslint
- support node 22, 24 and 26 in engines; @types/node 22
- make @loopback/sequelize a regular dependency so node 26 installs it
  (0.8.12 lists engines up to node 24, so npm skipped it as an optional
  dependency and the service failed to load)
- import Subscriber from the loopback4-notifications root instead of
  its dist folder
* Yes

* feat(oidc-service): move to loopback 8, typescript 7 and node 26

- move to loopback 8: core 8, repository, boot, context and
  rest-explorer 9, rest 16, openapi-v3 12, testlab 9, eslint-config 17
- move to loopback4-authentication 15, loopback4-authorization 10 and
  loopback4-soft-delete 13
- build with @loopback/build 13 (typescript 7); typescript is now the
  typescript 6 alias for eslint
- support node 22, 24 and 26 in engines; @types/node 22
* Yes

* feat(payment-service): move to loopback 8, typescript 7 and node 26

- move to loopback 8: core 8, repository, boot, context and
  rest-explorer 9, rest 16, openapi-v3 12, testlab 9, eslint-config 17
- move to loopback4-authentication 15, loopback4-authorization 10 and
  loopback4-soft-delete 13
- build with @loopback/build 13 (typescript 7); typescript is now the
  typescript 6 alias for eslint
- support node 22, 24 and 26 in engines; @types/node 22
- make @loopback/sequelize a regular dependency so node 26 installs it
  (0.8.12 lists engines up to node 24, so npm skipped it as an optional
  dependency and the service failed to load)
- add migration.js to .eslintignore; typescript-eslint 8 cannot parse
  javascript outside the typescript project
* Yes

* feat(reporting-service): move to loopback 8, typescript 7 and node 26

- move to loopback 8: core 8, repository, boot, context and
  rest-explorer 9, rest 16, openapi-v3 12, testlab 9, eslint-config 17
- build with @loopback/build 13 (typescript 7); typescript is now the
  typescript 6 alias for eslint
- support node 22, 24 and 26 in engines; @types/node 22
- add migration.js to .eslintignore; typescript-eslint 8 cannot parse
  javascript outside the typescript project
* Yes

* feat(scheduler-service): move to loopback 8, typescript 7 and node 26

- move to loopback 8: core 8, repository, boot, context and
  rest-explorer 9, rest 16, openapi-v3 12, testlab 9, eslint-config 17
- move to loopback4-authentication 15, loopback4-authorization 10,
  loopback4-soft-delete 13 and @sourceloop/audit-log 11
- build with @loopback/build 13 (typescript 7); typescript is now the
  typescript 6 alias for eslint
- support node 22, 24 and 26 in engines; @types/node 22
- make @loopback/sequelize a regular dependency so node 26 installs it
  (0.8.12 lists engines up to node 24, so npm skipped it as an optional
  dependency and the service failed to load)
* Yes

* feat(search-service): move to loopback 8, typescript 7 and node 26

- move to loopback 8: core 8, repository, boot, context and
  rest-explorer 9, rest 16, openapi-v3 12, testlab 9, eslint-config 17
- move to loopback4-authentication 15, loopback4-authorization 10 and
  loopback4-soft-delete 13
- build with @loopback/build 13 (typescript 7); typescript is now the
  typescript 6 alias for eslint
- support node 22, 24 and 26 in engines; @types/node 22
- make @loopback/sequelize a regular dependency so node 26 installs it
  (0.8.12 lists engines up to node 24, so npm skipped it as an optional
  dependency and the service failed to load)
- type the test runner expect as the testlab expect
* Yes

* feat(survey-service): move to loopback 8, typescript 7 and node 26

- move to loopback 8: core 8, repository, boot, context and
  rest-explorer 9, rest 16, openapi-v3 12, testlab 9, eslint-config 17
- move to loopback4-authentication 15, loopback4-authorization 10 and
  loopback4-soft-delete 13
- build with @loopback/build 13 (typescript 7); typescript is now the
  typescript 6 alias for eslint
- support node 22, 24 and 26 in engines; @types/node 22
- make @loopback/sequelize a regular dependency so node 26 installs it
  (0.8.12 lists engines up to node 24, so npm skipped it as an optional
  dependency and the service failed to load)
- type the delete promises as Promise<Count>[]
* Yes

* feat(task-service): move to loopback 8, typescript 7 and node 26

- move to loopback 8: core 8, repository, boot, context and
  rest-explorer 9, rest 16, openapi-v3 12, testlab 9, eslint-config 17
- move to loopback4-authentication 15 and loopback4-authorization 10
- build with @loopback/build 13 (typescript 7); typescript is now the
  typescript 6 alias for eslint
- support node 22, 24 and 26 in engines; @types/node 22
- make @loopback/sequelize a regular dependency so node 26 installs it
  (0.8.12 lists engines up to node 24, so npm skipped it as an optional
  dependency and the service failed to load)
* Yes

* feat(user-tenant-service): move to loopback 8, typescript 7 and node 26

- move to loopback 8: core 8, repository, boot, context and
  rest-explorer 9, rest 16, openapi-v3 12, testlab 9, eslint-config 17
- move to loopback4-authentication 15, loopback4-authorization 10 and
  loopback4-soft-delete 13
- build with @loopback/build 13 (typescript 7); typescript is now the
  typescript 6 alias for eslint
- support node 22, 24 and 26 in engines; @types/node 22
- make @loopback/sequelize a regular dependency so node 26 installs it
  (0.8.12 lists engines up to node 24, so npm skipped it as an optional
  dependency and the service failed to load)
- use nullish assignment for the default where and filter
* Yes

* feat(video-conferencing-service): move to loopback 8, typescript 7 and node 26

- move to loopback 8: core 8, repository, boot, context and
  rest-explorer 9, rest 16, openapi-v3 12, testlab 9, eslint-config 17
- move to loopback4-authentication 15, loopback4-authorization 10,
  loopback4-soft-delete 13 and @sourceloop/audit-log 11
- build with @loopback/build 13 (typescript 7); typescript is now the
  typescript 6 alias for eslint
- support node 22, 24 and 26 in engines; @types/node 22
- make @loopback/sequelize a regular dependency so node 26 installs it
  (0.8.12 lists engines up to node 24, so npm skipped it as an optional
  dependency and the service failed to load)
- await the twilio rejected-call assertions and use the call style
  instead of an eslint-disable comment
* Yes

* fix(cli): add mocha types only to projects that install mocha

- the plain project tsconfig always listed "mocha" in types, but
  package.plain.json.ejs adds @types/mocha only when mocha is chosen, so a
  project without loopback build and mocha failed its first build with
  TS2688
- list mocha in types only when project.mocha is set
- test the conditional in the tsconfig template
* Yes

* fix(cli): require npm 11 in scaffolded monorepos

- npm 10, which ships with node 22, ignores the root overrides inside a
  workspace when a lockfile exists, so sl microservice failed with
  ERESOLVE (peer @loopback/core ^7 from @loopback/boot 9)
- the scaffolded root declares devEngines npm >=11, so npm 10 stops with
  EBADDEVENGINES and a clear message; node 24 and 26 ship npm 11
- test the devEngines entry of the scaffold template
- document in the readme that monorepos need npm 11 or later
* Yes

* fix(deps): override semver below 7.8.6 for the range ReDoS advisory

- semver before 7.8.6 is hit by GHSA-rfgr-cjwv-66j6, which fails the audit
  gate through lerna
- lerna and nx pin semver exactly (7.7.2 and 7.7.4), so a relock can only
  lift the root copy
- add a version-keyed override for semver >=7.0.0 <7.8.6 so every 7.x copy
  resolves to the deduped 7.8.6, leaving the 5.x and 6.x copies alone




## <small>0.11.2 (2026-11-19)</small>

* fix(deps): bump node to 24.22.3 for november 2026 security release (#2657) ([532da2b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/532da2b)), closes [#2657](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2657)
* fix(deps): clear high- and medium-severity dependabot, trivy and vantage findings (#2639) ([c92481c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c92481c)), closes [#2639](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2639)





## <small>0.11.1 (2026-10-30)</small>

* chore(deps): bump node to 24 in sandboxes and raise cli engines to >=22 (#2626) ([0e73bdc](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0e73bdc)), closes [#2626](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2626)





## 0.11.0 (2026-10-08)

* fix(deps): resolve trivy high-severity vulnerabilities (#2616) ([8f9b03e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/8f9b03e)), closes [#2616](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2616)


### BREAKING CHANGE

* yes. @sourceloop/cli now requires yeoman-environment 6 and
Node >= 22.12 (it loads the ESM yeoman-environment via require(esm)), and
@sourceloop/observability now targets the OpenTelemetry JS SDK 2.x
(sdk-trace/resources 2.x, OTLP exporters 0.222). Consumers pinned to the
previous majors must upgrade accordingly.

* fix(deps): sync package-lock and package.json

* refactor(cli): return rejected promise instead of async-throw in mcp adapter prompt

* fix(deps): cap mocha below 12 so mochawesome reporter loads

mocha 12 removed mocha/lib/utils, which mochawesome 7.1.4 requires, causing ERR_MOCHA_INVALID_REPORTER in the CI test jobs. Override mochawesome's mocha to ^11.8.0 so the reporter resolves a compatible mocha.

* fix(deps): regenerate lockfile from clean checkout to restore dropped transitives

The previous lockfile was generated in a churned working tree and dropped transitive deps (peek-readable, readable-web-to-node-stream, @microsoft/tsdoc), causing CI test jobs to fail on 'Cannot find module'. Regenerated from a pristine checkout: complete tree (no dangling deps), Trivy 0, mocha capped below 12. Full workspace build and lerna test pass.




## <small>0.10.2 (2026-09-10)</small>

* refactor(all-services): resolve SonarCloud overall-code backlog (#2607) ([85463f5](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/85463f5)), closes [#2607](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2607) [#2607](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2607)





## <small>0.10.1 (2026-08-16)</small>

**Note:** Version bump only for package @sourceloop/user-tenant-example





## 0.10.0 (2026-06-19)

* refactor(deps): update catalog extension to latest version (#2565) ([d2c2fd8](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d2c2fd8)), closes [#2565](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2565) [#2564](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2564)
* chore(deps): upgrade catalog dependencies to latest versions (#2521) ([f5ecddf](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/f5ecddf)), closes [#2521](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2521) [#2510](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2510) [#2510](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2510) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00) [#2510](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2510) [#2510](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2510)


### BREAKING CHANGE

* yes
* yes
* YES




## <small>0.9.8 (2026-04-29)</small>

**Note:** Version bump only for package @sourceloop/user-tenant-example





## <small>0.9.7 (2026-03-09)</small>

**Note:** Version bump only for package @sourceloop/user-tenant-example





## <small>0.9.6 (2026-02-20)</small>

* fix(cli): replace swagger-stats to swagger-stats-sf (#2437) ([832c180](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/832c180)), closes [#2437](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2437)





## <small>0.9.5 (2026-02-17)</small>

**Note:** Version bump only for package @sourceloop/user-tenant-example





## <small>0.9.4 (2026-01-28)</small>

**Note:** Version bump only for package @sourceloop/user-tenant-example





## <small>0.9.3 (2026-01-02)</small>

**Note:** Version bump only for package @sourceloop/user-tenant-example





## <small>0.9.2 (2025-12-23)</small>

**Note:** Version bump only for package @sourceloop/user-tenant-example





## <small>0.9.1 (2025-09-12)</small>

**Note:** Version bump only for package @sourceloop/user-tenant-example





## 0.9.0 (2025-09-12)

* refactor(chore): loopback packages version upgrade (#2328) ([a728c9b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/a728c9b)), closes [#2328](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2328) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323)
* refactor(chore): version upgrade (#2336) ([cb1dba8](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/cb1dba8)), closes [#2336](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2336) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323)


### BREAKING CHANGE

* YES
* YES
* YES
* YES




## <small>0.8.8 (2025-09-11)</small>

**Note:** Version bump only for package @sourceloop/user-tenant-example





## <small>0.8.7 (2025-09-08)</small>

**Note:** Version bump only for package @sourceloop/user-tenant-example





## <small>0.8.6 (2025-08-25)</small>

**Note:** Version bump only for package @sourceloop/user-tenant-example





## <small>0.8.5 (2025-08-06)</small>

**Note:** Version bump only for package @sourceloop/user-tenant-example





## <small>0.8.4 (2025-07-23)</small>

**Note:** Version bump only for package @sourceloop/user-tenant-example





## <small>0.8.3 (2025-07-14)</small>

**Note:** Version bump only for package @sourceloop/user-tenant-example





## <small>0.8.2 (2025-07-04)</small>

**Note:** Version bump only for package @sourceloop/user-tenant-example





## <small>0.8.1 (2025-07-03)</small>

**Note:** Version bump only for package @sourceloop/user-tenant-example





## 0.8.0 (2025-06-11)

* refactor(chore): standardize node version to >=20 (#2263) ([0c9e42e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0c9e42e)), closes [#2263](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2263) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260)


### BREAKING CHANGE

* node version 18 is no longer supported
* node version 18 is no longer supported
* node version 18 is no longer supported
* node version 18 is no longer supported
* node vesion 18 is no longer supported




## <small>0.7.7 (2025-01-07)</small>

* chore(deps): version update (#2227) ([6d6b00e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/6d6b00e)), closes [#2227](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2227)





## <small>0.7.6 (2024-12-20)</small>

**Note:** Version bump only for package @sourceloop/user-tenant-example





## <small>0.7.5 (2024-12-05)</small>

**Note:** Version bump only for package @sourceloop/user-tenant-example





## <small>0.7.4 (2024-11-22)</small>

**Note:** Version bump only for package @sourceloop/user-tenant-example





## <small>0.7.3 (2024-10-22)</small>

**Note:** Version bump only for package @sourceloop/user-tenant-example





## <small>0.7.2 (2024-10-16)</small>

**Note:** Version bump only for package @sourceloop/user-tenant-example





## <small>0.7.1 (2024-09-30)</small>

**Note:** Version bump only for package @sourceloop/user-tenant-example





## 0.7.0 (2024-09-30)

* feat(authentication-service): add the implementation of auth0 strategy (#2164) ([ba0752d](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/ba0752d)), closes [#2164](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2164) [#2163](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2163) [#2163](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2163)





## <small>0.6.1 (2024-09-26)</small>

**Note:** Version bump only for package @sourceloop/user-tenant-example





## 0.6.0 (2024-08-05)

* chore(sandbox): fix the docker compose for sandbox (#2132) ([13a4945](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/13a4945)), closes [#2132](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2132) [#1962](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1962) [#1962](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1962) [#1962](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1962) [#1962](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1962) [#1962](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1962)
* chore(sandbox): version bump ([8ecc905](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/8ecc905))
* fix(sandbox): updated the user tenant example version (#2143) ([6cfe028](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/6cfe028)), closes [#2143](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2143) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## 0.2.0 (2024-06-11)

* chore(deps):  version update in sandbox (#2109) ([615d7f5](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/615d7f5)), closes [#2109](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2109) [#2104](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2104) [#2104](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2104)
* chore(deps): version bump commit (#2111) ([c87bc75](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c87bc75)), closes [#2111](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2111) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)
* fix(all-services): revert to pr 2072 (#2106) ([502812f](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/502812f)), closes [#2106](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2106) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)
* feat(all-services): Follow solid for repositories in all services (#2072) ([82c934b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/82c934b)), closes [#2072](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2072) [#2037](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2037)
* feat(ci-cd): changes to release only core (#2086) ([639e07e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/639e07e)), closes [#2086](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2086) [#2030](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2030) [#2030](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2030) [#2030](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2030)


### BREAKING CHANGE

* since breaking change
* since breaking change
* since this is a breaking chnage




## <small>0.1.5 (2024-04-05)</small>

**Note:** Version bump only for package @sourceloop/user-tenant-example





## <small>0.1.4 (2024-04-02)</small>

**Note:** Version bump only for package @sourceloop/user-tenant-example





## <small>0.1.3 (2024-03-26)</small>

**Note:** Version bump only for package @sourceloop/user-tenant-example





## <small>0.1.2 (2024-03-20)</small>

* chore(deps): combine dependabot updates (#2046) ([6391440](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/6391440)), closes [#2046](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2046)





## <small>0.1.1 (2024-03-12)</small>

**Note:** Version bump only for package @sourceloop/user-tenant-example





## 0.1.0 (2024-03-06)

* feat(chore): migrate to use npm workspaces (#1684) ([72d8f6e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/72d8f6e)), closes [#1684](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1684) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673)
* feat(sandbox): added example for user tenant service (#2024) ([9356678](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/9356678)), closes [#2024](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2024) [#1954](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1954) [#1954](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1954) [#1954](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1954) [#1954](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1954)


### BREAKING CHANGE

* lerna bootstrap command will not be supported
* lerna bootstrap command will not be supported
* lerna bootstrap command will not be supported
* lerna bootstrap will not be supported
* lerna bootstrap will not be supported
