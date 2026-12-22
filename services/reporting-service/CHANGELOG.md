# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 9.0.0 (2026-12-22)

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




## <small>8.1.4 (2026-11-19)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## <small>8.1.3 (2026-10-30)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## <small>8.1.2 (2026-10-08)</small>

* fix(sandbox): resolve trivy vulnerability findings in sandbox services (#2615) ([c262018](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c262018)), closes [#2615](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2615)





## <small>8.1.1 (2026-09-10)</small>

* refactor(all-services): resolve SonarCloud overall-code backlog (#2607) ([85463f5](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/85463f5)), closes [#2607](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2607) [#2607](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2607)
* fix(ci-cd): bump github actions to node 24 runtimes (#2602) ([057812b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/057812b)), closes [#2602](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2602) [#2601](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2601)





## 8.1.0 (2026-08-16)

* feat(cache): add sequelize support (#2554) ([d724198](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d724198)), closes [#2554](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2554) [#2552](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2552) [#2552](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2552) [#2552](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2552)





## 8.0.0 (2026-06-19)

* refactor(deps): update catalog extension to latest version (#2565) ([d2c2fd8](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d2c2fd8)), closes [#2565](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2565) [#2564](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2564)
* chore(deps): upgrade catalog dependencies to latest versions (#2521) ([f5ecddf](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/f5ecddf)), closes [#2521](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2521) [#2510](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2510) [#2510](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2510) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00) [#2510](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2510) [#2510](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2510)


### BREAKING CHANGE

* yes
* yes
* YES




## 7.1.0 (2026-04-29)

* feat(observability): add @sourceloop/observability with OTEL-first bootstrap, profiles, and pluggabl ([c3d46e8](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c3d46e8)), closes [#2502](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2502) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0) [#2502](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2502) [#2503](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2503)





## <small>7.0.9 (2026-03-09)</small>

* feat:Standardize Usage of New @sourceloop/core Controller Enhancements Across All ARC Services (#243 ([624e968](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/624e968)), closes [#2438](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2438) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399)
* fix(cli): fix the vulnerabilities in cli (#2443) ([b2b7351](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b2b7351)), closes [#2443](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2443) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## <small>7.0.8 (2026-02-20)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## <small>7.0.7 (2026-02-17)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## <small>7.0.6 (2026-01-28)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## <small>7.0.5 (2026-01-02)</small>

* chore(deps): fix vulnerability (#2391) ([b82fef5](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b82fef5)), closes [#2391](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2391) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## <small>7.0.4 (2025-12-23)</small>

* fix(cli): vulnerability fix for all services (#2383) ([6e025fd](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/6e025fd)), closes [#2383](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2383) [#2382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2382) [#2382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2382) [#2382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2382) [#2382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2382) [#2382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2382) [#2382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2382) [#2382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2382)





## <small>7.0.3 (2025-11-26)</small>

* refactor(all-services): fix sonarqube issues (#2358) ([3b42d44](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/3b42d44)), closes [#2358](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2358) [#2356](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2356) [#2356](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2356)





## <small>7.0.2 (2025-09-12)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## <small>7.0.1 (2025-09-12)</small>

* refactor(chore): version upgrade (#2342) ([00101e3](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/00101e3)), closes [#2342](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2342) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323)





## 7.0.0 (2025-09-12)

* GH-2323-version-upgrade (#2340) ([475679b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/475679b)), closes [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323) [#2340](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2340) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323)
* refactor(chore): loopback packages version upgrade (#2328) ([a728c9b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/a728c9b)), closes [#2328](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2328) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323)
* refactor(chore): version upgrade (#2336) ([cb1dba8](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/cb1dba8)), closes [#2336](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2336) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323)


### BREAKING CHANGE

* YES
* YES
* YES
* YES
* YES
* YES
* YES
* YES
* YES




## <small>6.1.2 (2025-09-11)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## <small>6.1.1 (2025-09-08)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## 6.1.0 (2025-08-25)

* feat(reporting-service): export enums from reporting service (#2317) ([492229d](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/492229d)), closes [#2317](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2317)





## <small>6.0.1 (2025-08-06)</small>

* refactor(chore): fix sonarqube issues (#2306) ([314d351](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/314d351)), closes [#2306](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2306) [#2302](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2302) [#2302](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2302) [#2302](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2302) [#2302](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2302)





## 6.0.0 (2025-07-23)

* fix(authentication-service):  added cache layer to the jwks implementation (#2241) ([b90e01d](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b90e01d)), closes [#2241](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2241)


### BREAKING CHANGE

* issue-2034




## <small>5.0.3 (2025-07-14)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## <small>5.0.2 (2025-07-04)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## <small>5.0.1 (2025-07-03)</small>

* refactor(chore): fix sonarqube issues (#2288) ([3dc9655](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/3dc9655)), closes [#2288](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2288) [#2287](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2287)





## 5.0.0 (2025-06-11)

* refactor(chore): standardize node version to >=20 (#2263) ([0c9e42e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0c9e42e)), closes [#2263](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2263) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260)
* fix(all-services): sonar issues (#2253) ([f2102cb](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/f2102cb)), closes [#2253](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2253) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252)


### BREAKING CHANGE

* node version 18 is no longer supported
* node version 18 is no longer supported
* node version 18 is no longer supported
* node version 18 is no longer supported
* node vesion 18 is no longer supported




## <small>4.0.2 (2025-01-07)</small>

* chore(deps): version update (#2227) ([6d6b00e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/6d6b00e)), closes [#2227](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2227)





## <small>4.0.1 (2024-12-20)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## 4.0.0 (2024-12-05)

* fix(authentication-service):  added idp server controller for login and discovery endpoint (#2131) ([e1bba2c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/e1bba2c)), closes [#2131](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2131)


### BREAKING CHANGE

* * feat(authentication-service): added the logic for rotation of keys with database

2034

* feat(authentication-service):  added final changes for idp server

MIGRATION CHANGE:
migration-20241105074844-
* JWT Asymmetric Signer and Verifier will be served from Database only. File support has been removed.

2034




## 3.1.0 (2024-11-22)

* feat(all-services): Automate Migration Execution on Installation with Optional MySQL or PostgreSQL M ([8b066bb](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/8b066bb)), closes [#2209](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2209)
* fix(all-services): update migration.js to run migration on post install (#2203) ([83dc724](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/83dc724)), closes [#2203](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2203)





## <small>3.0.3 (2024-10-22)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## <small>3.0.2 (2024-10-16)</small>

* chore(ci-cd): resolve sonar issues (#2179) ([12ec556](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/12ec556)), closes [#2179](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2179) [#2177](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2177) [#2177](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2177)
* chore(ci-cd): resolve sonar issues (#2180) ([19c969b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/19c969b)), closes [#2180](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2180) [#2177](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2177)





## <small>3.0.1 (2024-09-30)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## 3.0.0 (2024-09-30)

* fix(reporting-service): fix migration folder path (#2171) ([9d0a8cf](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/9d0a8cf)), closes [#2171](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2171) [#2170](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2170)
* feat(reporting-service): supports subqueries, multilevel function, da… (#2071) ([41247d2](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/41247d2)), closes [#2071](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2071)





## <small>2.1.4 (2024-09-26)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## <small>2.1.3 (2024-08-05)</small>

* chore(all-services): ping api in sandbox examples (#2134) ([b69cda1](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b69cda1)), closes [#2134](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2134) [#2133](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2133) [#2133](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2133)





## <small>2.1.2 (2024-06-11)</small>

* chore: publish release ([89d1599](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/89d1599))
* chore(deps): loopback and sourceloop version update (#2108) ([9cd8962](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/9cd8962)), closes [#2108](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2108) [#2104](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2104) [#2104](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2104)
* chore(deps): version bump commit (#2111) ([c87bc75](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c87bc75)), closes [#2111](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2111) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)
* fix(all-services): revert to pr 2072 (#2106) ([502812f](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/502812f)), closes [#2106](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2106) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)





## <small>2.1.1 (2024-06-10)</small>

* fix(all-services): revert to pr 2072 (#2106) ([502812f](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/502812f)), closes [#2106](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2106) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)





## 2.1.0 (2024-05-20)

* feat(all-services): Follow solid for repositories in all services (#2072) ([82c934b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/82c934b)), closes [#2072](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2072) [#2037](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2037)





## 2.0.0 (2024-05-07)

* feat(all-services): update core package in all services (#2091) ([8b1703f](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/8b1703f)), closes [#2091](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2091) [#2077](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2077) [#2077](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2077)


### BREAKING CHANGE

* update the core major version
* Updated core package




## <small>0.9.1 (2024-04-05)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## 0.9.0 (2024-03-26)

* feat(deps): update template dependencies (#2047) ([75fc35e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/75fc35e)), closes [#2047](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2047) [#2045](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2045) [#2045](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2045)


### BREAKING CHANGE

* loopback and sourceloop versions update
* major version updates




## <small>0.8.3 (2024-03-20)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## <small>0.8.2 (2024-03-12)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## <small>0.8.1 (2024-03-06)</small>

* chore(all-services): sonar fix (#2014) ([55c5b02](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/55c5b02)), closes [#2014](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2014) [#2013](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2013) [#2013](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2013)





## 0.8.0 (2024-02-20)

* feat(reporting service): complete reimplementation (#1843) ([e4da8bb](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/e4da8bb)), closes [#1843](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1843)





## <small>0.7.5 (2024-01-19)</small>

* chore(deps): update sourceloop and loopback packages version (#1928) ([d9d1b20](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d9d1b20)), closes [#1928](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1928) [#1903](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1903)





## <small>0.7.4 (2024-01-09)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## <small>0.7.3 (2024-01-01)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## <small>0.7.2 (2023-12-22)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## <small>0.7.1 (2023-12-19)</small>

* chore(deps): fix the synk high issues (#1845) ([0a536b4](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0a536b4)), closes [#1845](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1845) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## 0.7.0 (2023-12-07)

* feat(deps): update to latest loopback 4 authentication version (#1826) ([5b827fc](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5b827fc)), closes [#1826](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1826) [#1825](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1825) [#1825](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1825)


### BREAKING CHANGE

* breaking version update
* optional dependencies need to bind required providers




## <small>0.6.1 (2023-12-07)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## 0.6.0 (2023-11-09)

* feat(chore): migrate to use npm workspaces (#1684) ([72d8f6e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/72d8f6e)), closes [#1684](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1684) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673)


### BREAKING CHANGE

* lerna bootstrap command will not be supported
* lerna bootstrap command will not be supported
* lerna bootstrap command will not be supported
* lerna bootstrap will not be supported
* lerna bootstrap will not be supported




## <small>0.5.7 (2023-10-05)</small>

* refactor(all-services): remove redundant `posttest` script (#1677) ([4b252cf](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/4b252cf)), closes [#1677](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1677) [#1657](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1657)





## <small>0.5.6 (2023-09-01)</small>

* refactor(all-services): fix sonar code smells (#1602) ([51f1cc3](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/51f1cc3)), closes [#1602](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1602)





## <small>0.5.5 (2023-08-10)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## <small>0.5.4 (2023-07-28)</small>

* refactor(chore): remove useless constructors in all services (#1577) ([8df9f0d](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/8df9f0d)), closes [#1577](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1577)





## <small>0.5.3 (2023-07-18)</small>

* chore(deps): sourceloop and loopback version updates (#1552) ([7010428](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/7010428)), closes [#1552](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1552) [#1436](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1436) [#1436](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1436)





## <small>0.5.2 (2023-07-11)</small>

* chore(deps): package lock upgrade (#1519) ([5aaddbf](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5aaddbf)), closes [#1519](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1519)





## <small>0.5.1 (2023-06-10)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## 0.5.0 (2023-06-08)

* chore(deps): update loopback and sourceloop versions (#1437) ([fafdfd8](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/fafdfd8)), closes [#1437](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1437) [#1436](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1436) [#1436](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1436)
* feat(chore): remove support for node v14,v12 (#1411) ([eda2051](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/eda2051)), closes [#1411](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1411) [#1382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1382)


### BREAKING CHANGE

* End of life of node v14 and node v12




## <small>0.4.10 (2023-05-11)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## <small>0.4.9 (2023-05-03)</small>

* refactor(all-services): add support for node 18 (#1380) ([c195255](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c195255)), closes [#1380](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1380) [#1359](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1359)
* chore(all-services): update license and copyright headers (#1405) ([7493640](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/7493640)), closes [#1405](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1405)





## <small>0.4.8 (2023-04-27)</small>

* chore(deps): Loopback and sourceloop version update (#1393) ([ef40a1d](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/ef40a1d)), closes [#1393](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1393) [#1392](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1392)





## <small>0.4.7 (2023-03-15)</small>

* chore(deps): loopback and sourceloop packages version update (#1348) ([d823ea4](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d823ea4)), closes [#1348](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1348) [#1346](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1346) [#1346](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1346)
* chore(reporting-service): making the reporting service private (#1349) ([4524f40](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/4524f40)), closes [#1349](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1349)





## <small>0.4.6 (2023-03-06)</small>

* chore(deps): loopback and sourceloop version update (#1332) ([39e1f7a](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/39e1f7a)), closes [#1332](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1332) [#1331](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1331)





## <small>0.4.5 (2023-02-01)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## <small>0.4.4 (2023-01-31)</small>

* chore(deps): updating the loopback4-authentication package (#1260) ([99887d6](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/99887d6)), closes [#1260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1260) [#1259](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1259) [#1259](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1259)





## <small>0.4.3 (2023-01-20)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## <small>0.4.2 (2023-01-17)</small>

* chore(deps): loopback and sourceloop version update (#1211) ([3086a5b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/3086a5b)), closes [#1211](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1211) [#1206](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1206)
* docs(core): add mkdocs and typedoc configuration (#1193) ([4b348b1](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/4b348b1)), closes [#1193](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1193) [#1192](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1192)





## <small>0.4.1 (2023-01-12)</small>

* chore(deps): loopback and sourceloop version update (#1195) ([ea9bb21](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/ea9bb21)), closes [#1195](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1195) [#1194](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1194) [#1194](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1194)





## 0.4.0 (2022-12-21)

* refactor(chore): changes in the docker-compose (#1123) ([5704835](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5704835)), closes [#1123](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1123) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## <small>0.3.10 (2022-12-07)</small>

* chore(deps): update loopback and sourceloop packages (#1101) ([fc6b432](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/fc6b432)), closes [#1101](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1101) [#1100](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1100)





## <small>0.3.9 (2022-11-25)</small>

* chore(deps): loopback version update in services and packages (#1086) ([478668a](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/478668a)), closes [#1086](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1086)
* refactor(chore): fix sonar code smells (#1063) ([b4dee2c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b4dee2c)), closes [#1063](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1063) [#1052](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1052)





## <small>0.3.8 (2022-10-10)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## <small>0.3.7 (2022-09-26)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## <small>0.3.6 (2022-09-21)</small>

* chore(deps): update loopback4-soft-delete version in services (#1030) ([d386bc1](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d386bc1)), closes [#1030](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1030) [#1026](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1026)





## <small>0.3.5 (2022-09-21)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## <small>0.3.4 (2022-09-20)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## <small>0.3.3 (2022-09-12)</small>

* chore(deps): loopback version update for services (#1017) ([9a9d653](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/9a9d653)), closes [#1017](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1017) [#1015](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1015)





## <small>0.3.2 (2022-09-12)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## <small>0.3.1 (2022-09-02)</small>

* chore(deps): fixing typescript version for cli (#1005) ([9e561f2](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/9e561f2)), closes [#1005](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1005) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## 0.3.0 (2022-09-02)

* feat(deps): updated for minor update in loopback4 (#1003) ([b04ebad](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b04ebad)), closes [#1003](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1003) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)





## <small>0.2.10 (2022-08-30)</small>

* chore(deps): ignore angular libraries for release (#998) ([f2a8e8c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/f2a8e8c)), closes [#998](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/998) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## <small>0.2.9 (2022-08-26)</small>

* build(packages): versions update in packages (#979) ([149edf7](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/149edf7)), closes [#979](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/979) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)





## <small>0.2.8 (2022-07-27)</small>

* chore(core): update license, add copywrite to all ts files (#794) ([8753452](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/8753452)), closes [#794](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/794) [#754](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/754)





## <small>0.2.7 (2022-07-11)</small>

* chore(deps): fix vulnerability (#895) ([53004c0](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/53004c0)), closes [#895](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/895) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## <small>0.2.6 (2022-07-06)</small>

* chore: publish release ([3523386](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/3523386))
* refactor(chore): fix sonar code smells (#873) ([347d2f2](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/347d2f2)), closes [#873](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/873)





## <small>0.2.5 (2022-07-06)</small>

* refactor(chore): fix sonar code smells (#873) ([347d2f2](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/347d2f2)), closes [#873](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/873)





## <small>0.2.4 (2022-06-30)</small>

* chore(deps): update lb4 dependencies (#844) ([535ba19](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/535ba19)), closes [#844](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/844)
* perf(chore): sonar issues fix (#859) ([9adb36d](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/9adb36d)), closes [#859](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/859) [#856](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/856) [#856](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/856) [#856](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/856)





## <small>0.2.3 (2022-06-24)</small>

* perf(chore): sonar fixes (#847) ([910cf95](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/910cf95)), closes [#847](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/847) [#845](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/845)





## <small>0.2.2 (2022-05-30)</small>

* chore(deps): update loopback4-authorization in all services (#813) ([44d8e67](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/44d8e67)), closes [#813](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/813) [#754](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/754)





## <small>0.2.1 (2022-05-27)</small>

* chore(deps): changes for release (#809) ([e1a3490](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/e1a3490)), closes [#809](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/809) [#808](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/808)





## 0.2.0 (2022-05-27)

* chore(deps): update all lb4 dependencies (#805) ([572f7ae](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/572f7ae)), closes [#805](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/805) [#754](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/754) [#754](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/754)


### BREAKING CHANGE

* 




## <small>0.1.2 (2022-05-26)</small>

**Note:** Version bump only for package @sourceloop/reporting-service





## <small>0.1.1 (2022-05-09)</small>

* chore(deps): package lock update after sourceloop core release ([897af0a](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/897af0a)), closes [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)
* chore(deps): upgrade ejs to latest version v3.1.7 (#758) ([cdddb4a](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/cdddb4a)), closes [#758](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/758) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)





## 0.1.0 (2022-04-20)

* chore(deps): bump minimist in /services/reporting-service (#628) ([d74114a](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d74114a)), closes [#628](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/628)
* chore(deps): bump moment in /services/reporting-service (#672) ([1757c94](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/1757c94)), closes [#672](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/672)
* chore(deps): bump node-forge in /services/reporting-service (#638) ([c29a883](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c29a883)), closes [#638](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/638)
* chore(deps): bump urijs in /services/reporting-service (#685) ([be74772](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/be74772)), closes [#685](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/685)
* chore(deps): update all deps to latest version and solve security vulnerabilities (#689) ([30ee331](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/30ee331)), closes [#689](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/689)
* feat(services): adds reporting service feature (#600) ([84322b8](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/84322b8)), closes [#600](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/600)





## <small>3.2.2 (2022-03-06)</small>

* fix(chore): update package dependencies to latest version (#577) ([bb04c18](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/bb04c18)), closes [#577](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/577)
* chore(deps): bump urijs in /services/payment-service (#548) ([0468a4c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0468a4c)), closes [#548](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/548)





## <small>3.2.1 (2022-02-13)</small>

**Note:** Version bump only for package @sourceloop/payment-service





## 3.2.0 (2022-01-28)

* feat(sandbox): backend example of payment-service (#402) ([138349c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/138349c)), closes [#402](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/402)





## 3.1.0 (2022-01-16)

* feat(payment-service): add subscription payments (#360) ([83c8a09](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/83c8a09)), closes [#360](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/360)





## <small>3.0.1 (2021-12-26)</small>

* fix(core): fix versions in package locks and update references in tsconfig ([36b563e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/36b563e)), closes [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)





## 3.0.0 (2021-12-26)

* feat(core): add support for node.js v17 and upgrade to @loopback/cli v3 ([4115b6c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/4115b6c)), closes [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)
* fix(docs): add badge for node and npm version ([caaa1bd](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/caaa1bd))


### BREAKING CHANGE

* drop support for node.js v10




## 2.0.0 (2021-12-17)

* fix(core): upgrade all deps (#438) ([c52b7f1](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c52b7f1)), closes [#438](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/438)
* fix(docs): added badges ([a66ed14](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/a66ed14))


### BREAKING CHANGE

* bump major versions




## <small>1.0.5 (2021-11-11)</small>

**Note:** Version bump only for package @sourceloop/payment-service





## <small>1.0.4 (2021-11-09)</small>

* refactor(authentication-service): version bump in all services for release (#418) ([0808265](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0808265)), closes [#418](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/418) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)





## <small>1.0.2 (2021-11-09)</small>

**Note:** Version bump only for package @sourceloop/payment-service





## <small>1.0.1 (2021-10-24)</small>

* fix(core): fix all version problems ([7847008](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/7847008)), closes [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)





## 0.1.0 (2021-09-12)

* feat(payment-service): adds payment-service feature (#257) ([e571834](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/e571834)), closes [#257](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/257)
