# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 11.0.0 (2026-12-22)

* feat(core)!: move to loopback 8, typescript 7 and node 26 (#2676) ([63115c5](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/63115c5)), closes [#2676](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2676) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675) [#2675](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2675)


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




## <small>10.0.2 (2026-11-19)</small>

* fix(deps): bump node to 24.22.3 for november 2026 security release (#2657) ([532da2b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/532da2b)), closes [#2657](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2657)
* fix(deps): bump node-forge to 1.4.3 for CVE-2026-125335 (#2649) ([bdf3790](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/bdf3790)), closes [#2649](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2649) [#2646](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2646)





## <small>10.0.1 (2026-10-30)</small>

* chore(deps): bump node to 24 in sandboxes and raise cli engines to >=22 (#2626) ([0e73bdc](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0e73bdc)), closes [#2626](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2626)





## 10.0.0 (2026-10-08)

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




## <small>9.0.2 (2026-09-10)</small>

* refactor(all-services): resolve SonarCloud overall-code backlog (#2607) ([85463f5](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/85463f5)), closes [#2607](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2607) [#2607](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2607)





## <small>9.0.1 (2026-08-16)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## 9.0.0 (2026-06-19)

* refactor(deps): update catalog extension to latest version (#2565) ([d2c2fd8](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d2c2fd8)), closes [#2565](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2565) [#2564](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2564)
* chore(deps): upgrade catalog dependencies to latest versions (#2521) ([f5ecddf](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/f5ecddf)), closes [#2521](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2521) [#2510](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2510) [#2510](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2510) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00) [#2510](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2510) [#2510](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2510)


### BREAKING CHANGE

* yes
* yes
* YES




## <small>8.0.8 (2026-03-09)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>8.0.7 (2026-02-20)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>8.0.6 (2026-02-17)</small>

* fix(chore): fix trivy vulnerability (#2424) ([d0e5065](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d0e5065)), closes [#2424](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2424)





## <small>8.0.5 (2026-01-28)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>8.0.4 (2026-01-02)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>8.0.3 (2025-12-23)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>8.0.2 (2025-11-26)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>8.0.1 (2025-09-12)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## 8.0.0 (2025-09-12)

* refactor(chore): loopback packages version upgrade (#2328) ([a728c9b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/a728c9b)), closes [#2328](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2328) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323)
* refactor(chore): version upgrade (#2336) ([cb1dba8](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/cb1dba8)), closes [#2336](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2336) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323)


### BREAKING CHANGE

* YES
* YES
* YES
* YES




## <small>7.0.8 (2025-09-11)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>7.0.7 (2025-09-08)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>7.0.6 (2025-08-25)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>7.0.5 (2025-08-06)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>7.0.4 (2025-07-23)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>7.0.3 (2025-07-14)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>7.0.2 (2025-07-04)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>7.0.1 (2025-07-03)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## 7.0.0 (2025-06-11)

* refactor(chore): standardize node version to >=20 (#2263) ([0c9e42e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0c9e42e)), closes [#2263](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2263) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260)


### BREAKING CHANGE

* node version 18 is no longer supported
* node version 18 is no longer supported
* node version 18 is no longer supported
* node version 18 is no longer supported
* node vesion 18 is no longer supported




## <small>6.0.26 (2025-01-07)</small>

* chore(deps): version update (#2227) ([6d6b00e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/6d6b00e)), closes [#2227](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2227)





## <small>6.0.25 (2024-12-20)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>6.0.24 (2024-12-05)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>6.0.23 (2024-11-22)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>6.0.22 (2024-10-22)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>6.0.21 (2024-10-16)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>6.0.20 (2024-09-30)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>6.0.19 (2024-09-30)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>6.0.18 (2024-09-26)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>6.0.17 (2024-08-05)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>6.0.16 (2024-06-11)</small>

* chore(deps):  version update in sandbox (#2109) ([615d7f5](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/615d7f5)), closes [#2109](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2109) [#2104](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2104) [#2104](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2104)
* chore(deps): version bump commit (#2111) ([c87bc75](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c87bc75)), closes [#2111](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2111) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## <small>6.0.15 (2024-05-07)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>6.0.14 (2024-04-05)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>6.0.13 (2024-03-26)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>6.0.12 (2024-03-20)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>6.0.11 (2024-03-12)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>6.0.10 (2024-02-05)</small>

* chore(deps): update versions in sandbox and fix vulnerabilities  (#1941) ([5e37add](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5e37add)), closes [#1941](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1941) [#1934](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1934)





## <small>6.0.9 (2024-02-02)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>6.0.8 (2024-01-19)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>6.0.7 (2024-01-09)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>6.0.6 (2024-01-03)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>6.0.5 (2024-01-03)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>6.0.4 (2024-01-01)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>6.0.3 (2023-12-22)</small>

* chore(deps): fix the synk high issues (#1845) ([0a536b4](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0a536b4)), closes [#1845](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1845) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)
* chore(deps): fix the synk issues (#1853) ([be24dfb](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/be24dfb)), closes [#1853](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1853) [#1851](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1851)





## <small>6.0.2 (2023-12-07)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>6.0.1 (2023-12-07)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## 6.0.0 (2023-11-09)

* feat(chore): migrate to use npm workspaces (#1684) ([72d8f6e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/72d8f6e)), closes [#1684](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1684) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673)


### BREAKING CHANGE

* lerna bootstrap command will not be supported
* lerna bootstrap command will not be supported
* lerna bootstrap command will not be supported
* lerna bootstrap will not be supported
* lerna bootstrap will not be supported




## <small>5.0.20 (2023-10-05)</small>

* refactor(all-services): remove redundant `posttest` script (#1677) ([4b252cf](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/4b252cf)), closes [#1677](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1677) [#1657](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1657)





## <small>5.0.19 (2023-09-01)</small>

* [Snyk] Upgrade tslib from 2.6.0 to 2.6.1 (#1604) ([7a307f5](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/7a307f5)), closes [#1604](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1604)
* refactor(all-services): fix sonar code smells (#1602) ([51f1cc3](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/51f1cc3)), closes [#1602](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1602)





## <small>5.0.18 (2023-08-10)</small>

* [Snyk] Upgrade firebase-admin from 11.9.0 to 11.10.1 (#1595) ([0b32429](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0b32429)), closes [#1595](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1595)
* [Snyk] Upgrade nodemailer from 6.9.3 to 6.9.4 (#1599) ([b5db0cc](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b5db0cc)), closes [#1599](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1599)





## <small>5.0.17 (2023-07-28)</small>

* chore(deps-dev): bump semver from 5.7.1 to 5.7.2 in /sandbox/notification-socket-example (#1574) ([e8eb14a](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/e8eb14a)), closes [#1574](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1574)
* chore(deps): bump protobufjs and google-gax in /sandbox/notification-socket-example (#1566) ([3c54b2c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/3c54b2c)), closes [#1566](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1566)





## <small>5.0.16 (2023-07-21)</small>

* chore(deps-dev): bump word-wrap from 1.2.3 to 1.2.4 (#1558) ([5754937](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5754937)), closes [#1558](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1558)





## <small>5.0.15 (2023-07-18)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>5.0.14 (2023-07-11)</small>

* chore(deps): combine snyk updates (#1480) ([ef93ac6](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/ef93ac6)), closes [#1480](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1480)
* chore(deps): package lock upgrade (#1519) ([5aaddbf](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5aaddbf)), closes [#1519](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1519)





## <small>5.0.13 (2023-06-19)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>5.0.12 (2023-06-10)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>5.0.11 (2023-06-08)</small>

* refactor(all-services): remove empty and unnecessary folder (#1423) ([15c8235](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/15c8235)), closes [#1423](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1423)





## <small>5.0.10 (2023-05-11)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>5.0.9 (2023-05-03)</small>

* chore(all-services): update license and copyright headers (#1405) ([7493640](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/7493640)), closes [#1405](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1405)





## <small>5.0.8 (2023-04-27)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>5.0.7 (2023-03-21)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>5.0.6 (2023-03-15)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>5.0.5 (2023-03-06)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>5.0.4 (2023-02-01)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>5.0.3 (2023-01-31)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>5.0.2 (2023-01-20)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>5.0.1 (2023-01-17)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## 5.0.0 (2023-01-12)

* refactor(chore): changes in the docker-compose (#1123) ([5704835](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5704835)), closes [#1123](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1123) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## <small>4.0.13 (2022-12-07)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>4.0.12 (2022-11-25)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>4.0.11 (2022-10-10)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>4.0.10 (2022-09-26)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>4.0.9 (2022-09-21)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>4.0.8 (2022-09-21)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>4.0.7 (2022-09-20)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>4.0.6 (2022-09-12)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>4.0.5 (2022-09-12)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>4.0.4 (2022-09-06)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>4.0.3 (2022-09-02)</small>

* chore(deps): fixing typescript version for cli (#1005) ([9e561f2](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/9e561f2)), closes [#1005](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1005) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## <small>4.0.2 (2022-09-02)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>4.0.1 (2022-08-30)</small>

* chore(deps): ignore angular libraries for release (#998) ([f2a8e8c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/f2a8e8c)), closes [#998](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/998) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## 4.0.0 (2022-08-26)

* build(packages): versions update in packages (#979) ([149edf7](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/149edf7)), closes [#979](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/979) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)
* build(sandbox): update versions in all examples (#996) ([ebafab0](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/ebafab0)), closes [#996](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/996)
* build(sandbox): upgrade sandbox examples versions (#929) ([2b56e9e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/2b56e9e)), closes [#929](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/929)
* feat(sandbox): Example of sending push notification via socketio (#935) ([e08cb71](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/e08cb71)), closes [#935](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/935) [#934](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/934) [#934](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/934) [#9934](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/9934) [#934](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/934)





## <small>3.0.3 (2022-07-27)</small>

* chore(core): update license, add copywrite to all ts files (#794) ([8753452](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/8753452)), closes [#794](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/794) [#754](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/754)





## <small>3.0.2 (2022-07-11)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>3.0.1 (2022-06-30)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## 3.0.0 (2022-06-24)

* perf(chore): sonar fixes (#847) ([910cf95](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/910cf95)), closes [#847](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/847) [#845](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/845)
* chore(deps): update deps in sandbox-examples (#832) ([5f38bac](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5f38bac)), closes [#832](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/832) [#831](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/831)





## <small>2.1.16 (2022-05-30)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>2.1.15 (2022-05-27)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>2.1.14 (2022-05-27)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>2.1.13 (2022-05-26)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>2.1.12 (2022-05-09)</small>

* chore(deps): update deps for sandbox (#731) ([c4a5ee5](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c4a5ee5)), closes [#731](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/731)





## <small>2.1.11 (2022-04-20)</small>

* chore(deps): bump moment in /sandbox/notification-socket-example (#654) ([57eae44](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/57eae44)), closes [#654](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/654)





## <small>2.1.10 (2022-03-30)</small>

* chore(deps): bump swagger-ui-dist (#603) ([22ac3a8](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/22ac3a8)), closes [#603](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/603)





## <small>2.1.9 (2022-03-13)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>2.1.8 (2022-03-06)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>2.1.7 (2022-03-01)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>2.1.6 (2022-02-13)</small>

* fix(core): fix versions in package locks and update references in tsconfig ([36b563e](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/36b563e)), closes [#0](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/0)
* fix(docs): add badge for node and npm version ([caaa1bd](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/caaa1bd))
* fix(version): microservice-catalog sandbox examples latest version (#452) ([6866f89](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/6866f89)), closes [#452](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/452)





## <small>2.1.5 (2021-12-17)</small>

* fix: upgrade @loopback/boot from 3.4.0 to 3.4.4 (#422) ([ff28928](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/ff28928)), closes [#422](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/422)
* fix: upgrade @loopback/repository from 3.6.0 to 3.7.3 (#425) ([12302f3](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/12302f3)), closes [#425](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/425)
* fix: upgrade @loopback/rest-explorer from 3.3.0 to 3.3.4 (#423) ([f5aa597](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/f5aa597)), closes [#423](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/423)
* fix(core): upgrade all deps (#438) ([c52b7f1](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/c52b7f1)), closes [#438](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/438)





## <small>2.1.4 (2021-11-11)</small>

* chore(deps): bump validator in /sandbox/notification-socket-example (#410) ([ed0581e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/ed0581e)), closes [#410](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/410)





## <small>2.1.3 (2021-11-09)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>2.1.2 (2021-11-09)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>2.1.1 (2021-10-24)</small>

* fix(core): fix all version problems ([7847008](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/7847008)), closes [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)
* chore(deps): bump passport-oauth2 (#374) ([5a5fd55](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5a5fd55)), closes [#374](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/374)





## <small>2.0.6 (2021-09-12)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>2.0.5 (2021-08-06)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## <small>2.0.4 (2021-07-24)</small>

* fix(core): upgrade loopback4-soft-delete ([f653e0c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/f653e0c)), closes [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)
* refactor(authentication-service): fix sonar issues (#266) ([3ea2082](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/3ea2082)), closes [#266](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/266) [#251](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/251)





## <small>2.0.3 (2021-07-14)</small>

* perf(all services): added security property in all the controllers an… (#232) ([e37a5a1](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/e37a5a1)), closes [#232](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/232)





## <small>2.0.2 (2021-06-14)</small>

* docs: add openapi spec docs in examples and improve the docs in services (#215) ([baec0f1](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/baec0f1)), closes [#215](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/215)
* fix(core): update nodejs version in docker file to latest (#227) ([b12ce80](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b12ce80)), closes [#227](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/227)





## <small>2.0.1 (2021-05-19)</small>

**Note:** Version bump only for package @sourceloop/notification-socket-example





## 2.0.0 (2021-05-12)

**Note:** Version bump only for package @sourceloop/notification-socket-example





## 2.0.0-alpha.17 (2021-05-12)

* fix(authentication-service): fixed version of loopback packages in all services (#191) ([7eb9a60](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/7eb9a60)), closes [#191](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/191)
* feat(sandbox): scheduler-example (#183) ([7f6df63](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/7f6df63)), closes [#183](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/183)





# [2.0.0-alpha.16](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/notification-socket-example@2.0.0-alpha.15...@sourceloop/notification-socket-example@2.0.0-alpha.16) (2021-04-26)

**Note:** Version bump only for package @sourceloop/notification-socket-example





# [2.0.0-alpha.15](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/notification-socket-example@2.0.0-alpha.14...@sourceloop/notification-socket-example@2.0.0-alpha.15) (2021-03-17)

**Note:** Version bump only for package @sourceloop/notification-socket-example





# [2.0.0-alpha.14](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/notification-socket-example@2.0.0-alpha.13...@sourceloop/notification-socket-example@2.0.0-alpha.14) (2021-02-06)

**Note:** Version bump only for package @sourceloop/notification-socket-example





# [2.0.0-alpha.13](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/notification-socket-example@2.0.0-alpha.12...@sourceloop/notification-socket-example@2.0.0-alpha.13) (2021-02-04)

**Note:** Version bump only for package @sourceloop/notification-socket-example





# [2.0.0-alpha.12](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/notification-socket-example@2.0.0-alpha.11...@sourceloop/notification-socket-example@2.0.0-alpha.12) (2021-02-01)

**Note:** Version bump only for package @sourceloop/notification-socket-example





# [2.0.0-alpha.11](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/notification-socket-example@2.0.0-alpha.10...@sourceloop/notification-socket-example@2.0.0-alpha.11) (2021-01-30)

**Note:** Version bump only for package @sourceloop/notification-socket-example





# [2.0.0-alpha.10](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/notification-socket-example@2.0.0-alpha.9...@sourceloop/notification-socket-example@2.0.0-alpha.10) (2021-01-19)

**Note:** Version bump only for package @sourceloop/notification-socket-example





# [2.0.0-alpha.9](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/notification-socket-example@2.0.0-alpha.8...@sourceloop/notification-socket-example@2.0.0-alpha.9) (2020-12-30)

**Note:** Version bump only for package @sourceloop/notification-socket-example





# [2.0.0-alpha.8](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/notification-socket-example@2.0.0-alpha.7...@sourceloop/notification-socket-example@2.0.0-alpha.8) (2020-12-30)

**Note:** Version bump only for package @sourceloop/notification-socket-example





# [2.0.0-alpha.7](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/notification-socket-example@2.0.0-alpha.6...@sourceloop/notification-socket-example@2.0.0-alpha.7) (2020-12-22)

**Note:** Version bump only for package @sourceloop/notification-socket-example





# [2.0.0-alpha.6](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/notification-socket-example@2.0.0-alpha.5...@sourceloop/notification-socket-example@2.0.0-alpha.6) (2020-12-18)


### Features

* **core:** added helmet, rate limit in sequence when respective configs are present ([#101](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/101)) ([cbcc00c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/cbcc00ca058299c284aa8a6857ccf73ed0621536))





# [2.0.0-alpha.5](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/notification-socket-example@2.0.0-alpha.4...@sourceloop/notification-socket-example@2.0.0-alpha.5) (2020-12-08)

**Note:** Version bump only for package @sourceloop/notification-socket-example





# [2.0.0-alpha.4](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/notification-socket-example@2.0.0-alpha.3...@sourceloop/notification-socket-example@2.0.0-alpha.4) (2020-12-07)

**Note:** Version bump only for package @sourceloop/notification-socket-example





# [2.0.0-alpha.3](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/notification-socket-example@2.0.0-alpha.2...@sourceloop/notification-socket-example@2.0.0-alpha.3) (2020-12-07)

**Note:** Version bump only for package @sourceloop/notification-socket-example





# [2.0.0-alpha.2](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/notification-socket-example@2.0.0-alpha.1...@sourceloop/notification-socket-example@2.0.0-alpha.2) (2020-12-07)

**Note:** Version bump only for package @sourceloop/notification-socket-example





# [2.0.0-alpha.1](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/notification-socket-example@2.0.0-alpha.0...@sourceloop/notification-socket-example@2.0.0-alpha.1) (2020-11-17)

**Note:** Version bump only for package @sourceloop/notification-socket-example





# [2.0.0-alpha.0](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/notification-socket-example@1.1.0-alpha.7...@sourceloop/notification-socket-example@2.0.0-alpha.0) (2020-11-15)


### Features

* **authentication-service:** LB4-Authorization dependancy upgrade ([#92](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/92)) ([6541ad1](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/6541ad1c68c5d764f1ef211b0c6d77b263a1520f))


### BREAKING CHANGES

* **authentication-service:** Loopback4-authorization authorize metadata changes

RPMS-413

* fix(authentication-service): removed code smells

RPMS-413

* fix(authentication-service): code smells, and added name attribute to entity

RPMS-413

* feat(authentication-service): update lb4-authorization to 3.1.1

Updated controller authorize decorator

RPMS-413

* feat(core): updated project dependencies, resolved test script issues

Updated loopback4-authorization to 3.1.1, and added loopback/metadata in in-mail and video
conferencing services, as test cases were failing.



RPMS-413

Co-authored-by: Mudassir Lakdawala <mudassirlakdawala7@gmail.com>





# [1.1.0-alpha.7](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/notification-socket-example@1.1.0-alpha.6...@sourceloop/notification-socket-example@1.1.0-alpha.7) (2020-11-04)

**Note:** Version bump only for package @sourceloop/notification-socket-example





# [1.1.0-alpha.6](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/notification-socket-example@1.1.0-alpha.5...@sourceloop/notification-socket-example@1.1.0-alpha.6) (2020-11-03)

**Note:** Version bump only for package @sourceloop/notification-socket-example





# [1.1.0-alpha.5](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/notification-socket-example@1.1.0-alpha.4...@sourceloop/notification-socket-example@1.1.0-alpha.5) (2020-11-03)

**Note:** Version bump only for package @sourceloop/notification-socket-example





# [1.1.0-alpha.4](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/notification-socket-example@1.1.0-alpha.3...@sourceloop/notification-socket-example@1.1.0-alpha.4) (2020-10-30)

**Note:** Version bump only for package @sourceloop/notification-socket-example





# [1.1.0-alpha.3](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/notification-socket-example@1.1.0-alpha.2...@sourceloop/notification-socket-example@1.1.0-alpha.3) (2020-10-27)

**Note:** Version bump only for package @sourceloop/notification-socket-example





# [1.1.0-alpha.2](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/notification-socket-example@1.1.0-alpha.1...@sourceloop/notification-socket-example@1.1.0-alpha.2) (2020-10-19)

**Note:** Version bump only for package @sourceloop/notification-socket-example





# [1.1.0-alpha.1](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/notification-socket-example@1.1.0-alpha.0...@sourceloop/notification-socket-example@1.1.0-alpha.1) (2020-10-08)

**Note:** Version bump only for package @sourceloop/notification-socket-example





# 1.1.0-alpha.0 (2020-10-07)


### Features

* **sandbox-testing:** add sample app in sandbox for socket io integration ([31285d9](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/31285d9a690bc438fc175379ad815cfaca4e72a7))
