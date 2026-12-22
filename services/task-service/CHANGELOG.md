# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 12.0.0 (2026-12-22)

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




## <small>11.1.3 (2026-11-19)</small>

* fix(deps): clear open dependabot alerts that have a patched version (#2643) ([2f8ba16](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/2f8ba16)), closes [#2643](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2643)





## <small>11.1.2 (2026-10-30)</small>

**Note:** Version bump only for package @sourceloop/task-service





## <small>11.1.1 (2026-09-10)</small>

* refactor(all-services): resolve SonarCloud overall-code backlog (#2607) ([85463f5](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/85463f5)), closes [#2607](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2607) [#2607](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2607)
* refactor(all-services): resolve sonarcloud reliability and security issues (#2604) ([c3a9ed1](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c3a9ed1)), closes [#2604](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2604) [#2603](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2603) [#2603](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2603)
* fix(ci-cd): bump github actions to node 24 runtimes (#2602) ([057812b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/057812b)), closes [#2602](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2602) [#2601](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2601)





## 11.1.0 (2026-08-16)

* feat(cache): add sequelize support (#2554) ([d724198](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d724198)), closes [#2554](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2554) [#2552](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2552) [#2552](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2552) [#2552](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2552)





## 11.0.0 (2026-06-19)

* refactor(deps): update catalog extension to latest version (#2565) ([d2c2fd8](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d2c2fd8)), closes [#2565](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2565) [#2564](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2564)
* chore(deps): upgrade catalog dependencies to latest versions (#2521) ([f5ecddf](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/f5ecddf)), closes [#2521](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2521) [#2510](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2510) [#2510](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2510) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00) [#2510](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2510) [#2510](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2510)


### BREAKING CHANGE

* yes
* yes
* YES




## 10.1.0 (2026-04-29)

* feat(observability): add @sourceloop/observability with OTEL-first bootstrap, profiles, and pluggabl ([c3d46e8](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c3d46e8)), closes [#2502](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2502) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0) [#2502](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2502) [#2503](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2503)





## 10.0.0 (2026-03-09)

* feat:Standardize Usage of New @sourceloop/core Controller Enhancements Across All ARC Services (#243 ([624e968](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/624e968)), closes [#2438](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2438) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399)
* fix(all-services): add ./controllers subpath exports and update imports (#2439) ([6526626](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/6526626)), closes [#2439](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2439) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)


### BREAKING CHANGE

* Yes




## <small>9.0.5 (2026-02-20)</small>

**Note:** Version bump only for package @sourceloop/task-service





## <small>9.0.4 (2026-02-17)</small>

**Note:** Version bump only for package @sourceloop/task-service





## <small>9.0.3 (2026-01-28)</small>

**Note:** Version bump only for package @sourceloop/task-service





## <small>9.0.2 (2026-01-02)</small>

* chore(deps): fix vulnerability (#2391) ([b82fef5](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b82fef5)), closes [#2391](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2391) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## <small>9.0.1 (2025-12-23)</small>

* fix(cli): vulnerability fix for all services (#2383) ([6e025fd](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/6e025fd)), closes [#2383](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2383) [#2382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2382) [#2382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2382) [#2382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2382) [#2382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2382) [#2382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2382) [#2382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2382) [#2382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2382)





## 9.0.0 (2025-10-14)

* feat(task-service): notes column in tasks table (#2345) ([24df6c9](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/24df6c9)), closes [#2345](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2345) [#2344](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2344)





## 8.0.0 (2025-09-12)

* refactor(chore): dist added (#2343) ([27aefcc](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/27aefcc)), closes [#2343](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2343) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323)


### BREAKING CHANGE

* YES




## 7.0.0 (2025-09-12)

* refactor(chore): loopback packages version upgrade (#2328) ([a728c9b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/a728c9b)), closes [#2328](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2328) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323)
* refactor(chore): version upgrade (#2336) ([cb1dba8](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/cb1dba8)), closes [#2336](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2336) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323)


### BREAKING CHANGE

* YES
* YES
* YES
* YES




## <small>6.0.4 (2025-09-11)</small>

**Note:** Version bump only for package @sourceloop/task-service





## <small>6.0.3 (2025-09-08)</small>

**Note:** Version bump only for package @sourceloop/task-service





## <small>6.0.2 (2025-08-25)</small>

**Note:** Version bump only for package @sourceloop/task-service





## <small>6.0.1 (2025-08-06)</small>

* refactor(chore): fix sonarqube issues (#2306) ([314d351](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/314d351)), closes [#2306](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2306) [#2302](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2302) [#2302](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2302) [#2302](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2302) [#2302](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2302)





## 6.0.0 (2025-07-23)

* fix(authentication-service):  added cache layer to the jwks implementation (#2241) ([b90e01d](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b90e01d)), closes [#2241](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2241)


### BREAKING CHANGE

* issue-2034




## <small>5.0.3 (2025-07-14)</small>

**Note:** Version bump only for package @sourceloop/task-service





## <small>5.0.2 (2025-07-04)</small>

**Note:** Version bump only for package @sourceloop/task-service





## <small>5.0.1 (2025-07-03)</small>

* refactor(chore): fix sonarqube issues (#2288) ([3dc9655](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/3dc9655)), closes [#2288](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2288) [#2287](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2287)





## 5.0.0 (2025-06-11)

* refactor(chore): standardize node version to >=20 (#2263) ([0c9e42e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0c9e42e)), closes [#2263](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2263) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260)


### BREAKING CHANGE

* node version 18 is no longer supported
* node version 18 is no longer supported
* node version 18 is no longer supported
* node version 18 is no longer supported
* node vesion 18 is no longer supported




## <small>4.0.3 (2025-03-04)</small>

* fix(bpmn-service): add new worker key to handle OptimisticLockingException error (#2245) ([85fc923](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/85fc923)), closes [#2245](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2245)





## <small>4.0.2 (2025-01-07)</small>

* chore(deps): version update (#2227) ([6d6b00e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/6d6b00e)), closes [#2227](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2227)





## <small>4.0.1 (2024-12-20)</small>

* fix(deps): add node-jose dependecy in core , task-service and user-tenant service (#2228) ([5a37a10](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5a37a10)), closes [#2228](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2228) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)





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




## 3.2.0 (2024-11-22)

* feat(all-services): Automate Migration Execution on Installation with Optional MySQL or PostgreSQL M ([8b066bb](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/8b066bb)), closes [#2209](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2209)
* fix(all-services): update migration.js to run migration on post install (#2203) ([83dc724](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/83dc724)), closes [#2203](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2203)





## <small>3.1.3 (2024-10-22)</small>

**Note:** Version bump only for package @sourceloop/task-service





## <small>3.1.2 (2024-10-16)</small>

* chore(ci-cd): resolve sonar issues (#2179) ([12ec556](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/12ec556)), closes [#2179](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2179) [#2177](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2177) [#2177](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2177)
* chore(ci-cd): resolve sonar issues (#2180) ([19c969b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/19c969b)), closes [#2180](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2180) [#2177](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2177)





## <small>3.1.1 (2024-09-30)</small>

**Note:** Version bump only for package @sourceloop/task-service





## 3.1.0 (2024-09-30)

* feat(authentication-service): add the implementation of auth0 strategy (#2164) ([ba0752d](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/ba0752d)), closes [#2164](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2164) [#2163](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2163) [#2163](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2163)





## <small>3.0.1 (2024-09-26)</small>

**Note:** Version bump only for package @sourceloop/task-service





## 3.0.0 (2024-08-05)

* chore(all-services): ping api in sandbox examples (#2134) ([b69cda1](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b69cda1)), closes [#2134](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2134) [#2133](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2133) [#2133](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2133)
* chore(sandbox): fix the docker compose for sandbox (#2132) ([13a4945](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/13a4945)), closes [#2132](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2132) [#1962](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1962) [#1962](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1962) [#1962](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1962) [#1962](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1962) [#1962](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1962)
* fix(deps): fix sonar issues (#2127) ([f226bc7](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/f226bc7)), closes [#2127](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2127)
* fix(deps): sonar fix (#2129) ([1131668](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/1131668)), closes [#2129](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2129)





## <small>2.0.1 (2024-06-11)</small>

* chore(deps): loopback and sourceloop version update (#2108) ([9cd8962](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/9cd8962)), closes [#2108](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2108) [#2104](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2104) [#2104](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2104)
* chore(deps): version bump commit (#2111) ([c87bc75](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c87bc75)), closes [#2111](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2111) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## 2.0.0 (2024-05-07)

* feat(all-services): update core package in all services (#2091) ([8b1703f](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/8b1703f)), closes [#2091](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2091) [#2077](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2077) [#2077](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2077)
* feat(authentication-service): make asymmetric encryption of the token default (#2076) ([6b78867](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/6b78867)), closes [#2076](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2076) [#2030](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2030) [#2030](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2030)
* feat(core): update core package to use asymmetric token verification by default (#2078) ([756d956](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/756d956)), closes [#2078](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2078) [#2077](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2077)
* feat(task-service): Added patch api in task service to update any task. (#2033) ([12707b9](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/12707b9)), closes [#2033](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2033) [#2032](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2032)


### BREAKING CHANGE

* Config has to be provided to use symmetric encrytion
* Rather than symmetric ,asymmetric provider will be implemented by default
* update the core major version
* Updated core package




## <small>0.8.2 (2024-04-05)</small>

**Note:** Version bump only for package @sourceloop/task-service





## <small>0.8.1 (2024-03-29)</small>

**Note:** Version bump only for package @sourceloop/task-service





## 0.8.0 (2024-03-26)

* feat(deps): update template dependencies (#2047) ([75fc35e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/75fc35e)), closes [#2047](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2047) [#2045](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2045) [#2045](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2045)


### BREAKING CHANGE

* loopback and sourceloop versions update
* major version updates




## <small>0.7.1 (2024-03-20)</small>

**Note:** Version bump only for package @sourceloop/task-service





## 0.7.0 (2024-03-12)

* feat(task-service): delete process instances on Camunda for deleted tasks (#2028) ([e5d8540](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/e5d8540)), closes [#2028](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2028) [#1972](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1972)
* docs(all-services): update services readme (#2000) ([93a7f91](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/93a7f91)), closes [#2000](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2000)





## 0.6.0 (2024-02-02)

* chore(deps): update authentication component version in all services (#1962) ([eeac7f6](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/eeac7f6)), closes [#1962](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1962) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)
* feat(task-service): add sequelize support in task service (#1952) ([5c66e01](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5c66e01)), closes [#1952](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1952) [#1350](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1350) [#1350](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1350)





## <small>0.5.1 (2024-01-19)</small>

* chore(deps): update sourceloop and loopback packages version (#1928) ([d9d1b20](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d9d1b20)), closes [#1928](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1928) [#1903](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1903)





## 0.5.0 (2024-01-17)

* feat(task-service): complete reimplementation of task service (#1839) ([e79c28a](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/e79c28a)), closes [#1839](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1839) [#1785](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1785) [#1785](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1785) [#1785](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1785) [#1785](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1785) [#1785](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1785)





## <small>0.4.1 (2024-01-09)</small>

**Note:** Version bump only for package @sourceloop/task-service





## 0.4.0 (2024-01-01)

* feat(task-service): add mysql db migrations (#1864) ([5e52463](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5e52463)), closes [#1864](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1864) [#1836](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1836)





## <small>0.3.1 (2023-12-22)</small>

**Note:** Version bump only for package @sourceloop/task-service





## 0.3.0 (2023-12-07)

* feat(deps): update to latest loopback 4 authentication version (#1826) ([5b827fc](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5b827fc)), closes [#1826](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1826) [#1825](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1825) [#1825](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1825)


### BREAKING CHANGE

* breaking version update
* optional dependencies need to bind required providers




## <small>0.2.1 (2023-12-07)</small>

**Note:** Version bump only for package @sourceloop/task-service





## 0.2.0 (2023-11-09)

* feat(chore): migrate to use npm workspaces (#1684) ([72d8f6e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/72d8f6e)), closes [#1684](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1684) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673)


### BREAKING CHANGE

* lerna bootstrap command will not be supported
* lerna bootstrap command will not be supported
* lerna bootstrap command will not be supported
* lerna bootstrap will not be supported
* lerna bootstrap will not be supported




## 0.1.0 (2023-10-05)

* feat(task-service): new task management microservice  (#1487) ([0bd58fc](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0bd58fc)), closes [#1487](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1487)
