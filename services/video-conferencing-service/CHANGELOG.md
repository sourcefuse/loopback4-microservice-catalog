# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 22.0.0 (2026-12-22)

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




## <small>21.1.3 (2026-11-19)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## <small>21.1.2 (2026-10-30)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## <small>21.1.1 (2026-09-10)</small>

* refactor(all-services): resolve SonarCloud overall-code backlog (#2607) ([85463f5](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/85463f5)), closes [#2607](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2607) [#2607](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2607)
* refactor(all-services): resolve sonarcloud reliability and security issues (#2604) ([c3a9ed1](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c3a9ed1)), closes [#2604](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2604) [#2603](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2603) [#2603](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2603)
* fix(ci-cd): bump github actions to node 24 runtimes (#2602) ([057812b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/057812b)), closes [#2602](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2602) [#2601](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2601)





## 21.1.0 (2026-08-16)

* fix(cli): pin trivy-action to commit sha in scaffold template (#2598) ([f1b989a](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/f1b989a)), closes [#2598](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2598) [#2597](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2597)
* feat(cache): add sequelize support (#2554) ([d724198](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d724198)), closes [#2554](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2554) [#2552](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2552) [#2552](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2552) [#2552](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2552)





## 21.0.0 (2026-06-19)

* refactor(deps): update catalog extension to latest version (#2565) ([d2c2fd8](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d2c2fd8)), closes [#2565](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2565) [#2564](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2564)
* chore(deps): upgrade catalog dependencies to latest versions (#2521) ([f5ecddf](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/f5ecddf)), closes [#2521](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2521) [#2510](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2510) [#2510](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2510) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00) [#2510](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2510) [#2510](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2510)


### BREAKING CHANGE

* yes
* yes
* YES




## 20.0.0 (2026-03-09)

* feat:Standardize Usage of New @sourceloop/core Controller Enhancements Across All ARC Services (#243 ([624e968](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/624e968)), closes [#2438](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2438) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399) [#2399](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2399)
* fix(all-services): add ./controllers subpath exports and update imports (#2439) ([6526626](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/6526626)), closes [#2439](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2439) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)


### BREAKING CHANGE

* Yes




## <small>19.0.6 (2026-02-20)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## <small>19.0.5 (2026-02-17)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## <small>19.0.4 (2026-01-28)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## <small>19.0.3 (2026-01-02)</small>

* fix(video-conferencing-service): update the repository url in package ([cf2b2e7](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/cf2b2e7)), closes [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## <small>19.0.2 (2026-01-02)</small>

* chore(deps): fix vulnerability (#2391) ([b82fef5](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b82fef5)), closes [#2391](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2391) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## <small>19.0.1 (2025-12-23)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## 19.0.0 (2025-09-20)

* feat(chore): loopback packages upgrade (#2346) ([4a487f8](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/4a487f8)), closes [#2346](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2346) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323)


### BREAKING CHANGE

* YES




## 18.0.0 (2025-09-12)

* refactor(chore): dist added (#2343) ([27aefcc](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/27aefcc)), closes [#2343](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2343) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323)


### BREAKING CHANGE

* YES




## 17.0.0 (2025-09-12)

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




## <small>16.0.4 (2025-09-11)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## <small>16.0.3 (2025-09-08)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## <small>16.0.2 (2025-08-25)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## <small>16.0.1 (2025-08-06)</small>

* refactor(chore): fix sonarqube issues (#2306) ([314d351](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/314d351)), closes [#2306](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2306) [#2302](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2302) [#2302](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2302) [#2302](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2302) [#2302](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2302)





## 16.0.0 (2025-07-23)

* fix(authentication-service):  added cache layer to the jwks implementation (#2241) ([b90e01d](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b90e01d)), closes [#2241](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2241)


### BREAKING CHANGE

* issue-2034




## <small>15.0.3 (2025-07-14)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## <small>15.0.2 (2025-07-04)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## <small>15.0.1 (2025-07-03)</small>

* refactor(chore): fix sonarqube issues (#2288) ([3dc9655](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/3dc9655)), closes [#2288](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2288) [#2287](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2287)





## 15.0.0 (2025-06-11)

* refactor(chore): standardize node version to >=20 (#2263) ([0c9e42e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0c9e42e)), closes [#2263](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2263) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260)
* fix(all-services): sonar issues (#2253) ([f2102cb](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/f2102cb)), closes [#2253](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2253) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252)


### BREAKING CHANGE

* node version 18 is no longer supported
* node version 18 is no longer supported
* node version 18 is no longer supported
* node version 18 is no longer supported
* node vesion 18 is no longer supported




## <small>14.0.2 (2025-01-07)</small>

* chore(deps): version update (#2227) ([6d6b00e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/6d6b00e)), closes [#2227](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2227)





## <small>14.0.1 (2024-12-20)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## 14.0.0 (2024-12-05)

* fix(authentication-service):  added idp server controller for login and discovery endpoint (#2131) ([e1bba2c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/e1bba2c)), closes [#2131](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2131)


### BREAKING CHANGE

* * feat(authentication-service): added the logic for rotation of keys with database

2034

* feat(authentication-service):  added final changes for idp server

MIGRATION CHANGE:
migration-20241105074844-
* JWT Asymmetric Signer and Verifier will be served from Database only. File support has been removed.

2034




## 13.2.0 (2024-11-22)

* feat(all-services): Automate Migration Execution on Installation with Optional MySQL or PostgreSQL M ([8b066bb](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/8b066bb)), closes [#2209](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2209)
* fix(all-services): update migration.js to run migration on post install (#2203) ([83dc724](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/83dc724)), closes [#2203](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2203)





## <small>13.1.3 (2024-10-22)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## <small>13.1.2 (2024-10-16)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## <small>13.1.1 (2024-09-30)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## 13.1.0 (2024-09-30)

* feat(authentication-service): add the implementation of auth0 strategy (#2164) ([ba0752d](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/ba0752d)), closes [#2164](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2164) [#2163](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2163) [#2163](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2163)





## <small>13.0.2 (2024-09-26)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## <small>13.0.1 (2024-08-05)</small>

* chore(all-services): ping api in sandbox examples (#2134) ([b69cda1](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b69cda1)), closes [#2134](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2134) [#2133](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2133) [#2133](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2133)





## 13.0.0 (2024-06-11)

* chore(deps): loopback and sourceloop version update (#2108) ([9cd8962](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/9cd8962)), closes [#2108](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2108) [#2104](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2104) [#2104](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2104)
* chore(deps): version bump commit (#2111) ([c87bc75](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c87bc75)), closes [#2111](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2111) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)
* fix(video-conferencing-service): post /session should returns json (#2105) ([e3524d2](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/e3524d2)), closes [#2105](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2105) [#2087](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2087)


### BREAKING CHANGE

* post /session should returns json




## 12.0.0 (2024-05-07)

* feat(all-services): update core package in all services (#2091) ([8b1703f](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/8b1703f)), closes [#2091](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2091) [#2077](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2077) [#2077](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2077)


### BREAKING CHANGE

* update the core major version
* Updated core package




## <small>11.0.1 (2024-04-05)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## 11.0.0 (2024-03-26)

* feat(deps): update template dependencies (#2047) ([75fc35e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/75fc35e)), closes [#2047](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2047) [#2045](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2045) [#2045](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2045)


### BREAKING CHANGE

* loopback and sourceloop versions update
* major version updates




## <small>10.0.5 (2024-03-20)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## <small>10.0.4 (2024-03-12)</small>

* docs(all-services): update services readme (#2000) ([93a7f91](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/93a7f91)), closes [#2000](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2000)





## <small>10.0.3 (2024-02-02)</small>

* fix(cli): proper error message when microservice command not run from root folder (#1961) ([3ea4325](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/3ea4325)), closes [#1961](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1961) [#1956](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1956)
* chore(deps): update authentication component version in all services (#1962) ([eeac7f6](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/eeac7f6)), closes [#1962](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1962) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## <small>10.0.2 (2024-01-19)</small>

* chore(deps): update sourceloop and loopback packages version (#1928) ([d9d1b20](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d9d1b20)), closes [#1928](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1928) [#1903](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1903)





## <small>10.0.1 (2024-01-11)</small>

* fix(video-conferencing-service): fixed archiving issue while creating session (#1892) ([03624a8](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/03624a8)), closes [#1892](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1892) [#1822](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1822) [#1822](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1822) [#1822](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1822)





## 10.0.0 (2024-01-09)

* feat(video-conferencing-service): added missing migrations (#1891) ([229179c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/229179c)), closes [#1891](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1891) [#1821](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1821) [#1821](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1821)





## 9.0.0 (2024-01-01)

* fix(all-services): add sequelize as optional dependency (#1878) ([772b4f8](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/772b4f8)), closes [#1878](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1878) [#1866](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1866)
* fix(all-services): change sequelize dependency to optional (#1868) ([bf3962f](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/bf3962f)), closes [#1868](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1868) [#1866](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1866)
* feat(video-conferencing-service): add mysql db migrations (#1859) ([3b35394](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/3b35394)), closes [#1859](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1859) [#1836](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1836)





## <small>8.0.1 (2023-12-22)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## 8.0.0 (2023-12-19)

* fix(deps): upgrade twilio to latest ([c3e7fe9](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c3e7fe9)), closes [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)
* chore(all-services): fix sonar code smell overall (#1841) ([0fe4492](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0fe4492)), closes [#1841](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1841) [#1840](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1840)
* chore(deps): fix synk issues (#1846) ([67e5103](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/67e5103)), closes [#1846](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1846) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)
* chore(deps): fix the synk high issues (#1845) ([0a536b4](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0a536b4)), closes [#1845](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1845) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)


### BREAKING CHANGE

* Twilio package breaking changes




## 7.0.0 (2023-12-07)

* feat(deps): update to latest loopback 4 authentication version (#1826) ([5b827fc](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5b827fc)), closes [#1826](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1826) [#1825](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1825) [#1825](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1825)


### BREAKING CHANGE

* breaking version update
* optional dependencies need to bind required providers




## 6.1.0 (2023-12-07)

* feat(video-conferencing-service): add sequelize support in video-conferncing service (#1809) ([4830926](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/4830926)), closes [#1809](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1809) [#1350](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1350) [#1350](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1350)





## 6.0.0 (2023-11-09)

* feat(chore): migrate to use npm workspaces (#1684) ([72d8f6e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/72d8f6e)), closes [#1684](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1684) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673)


### BREAKING CHANGE

* lerna bootstrap command will not be supported
* lerna bootstrap command will not be supported
* lerna bootstrap command will not be supported
* lerna bootstrap will not be supported
* lerna bootstrap will not be supported




## <small>5.0.7 (2023-10-05)</small>

* refactor(all-services): remove redundant `posttest` script (#1677) ([4b252cf](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/4b252cf)), closes [#1677](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1677) [#1657](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1657)





## <small>5.0.6 (2023-09-01)</small>

* refactor(all-services): fix sonar code smells (#1602) ([51f1cc3](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/51f1cc3)), closes [#1602](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1602)





## <small>5.0.5 (2023-08-10)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## <small>5.0.4 (2023-07-28)</small>

* refactor(chore): remove useless constructors in all services (#1577) ([8df9f0d](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/8df9f0d)), closes [#1577](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1577)





## <small>5.0.3 (2023-07-18)</small>

* chore(deps): sourceloop and loopback version updates (#1552) ([7010428](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/7010428)), closes [#1552](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1552) [#1436](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1436) [#1436](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1436)





## <small>5.0.2 (2023-07-11)</small>

* chore(deps): combine dependabot updates (#1474) ([c333a9c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c333a9c)), closes [#1474](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1474)
* chore(deps): package lock upgrade (#1519) ([5aaddbf](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5aaddbf)), closes [#1519](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1519)





## <small>5.0.1 (2023-06-10)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## 5.0.0 (2023-06-08)

* chore(deps): update loopback and sourceloop versions (#1437) ([fafdfd8](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/fafdfd8)), closes [#1437](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1437) [#1436](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1436) [#1436](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1436)
* feat(chore): remove support for node v14,v12 (#1411) ([eda2051](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/eda2051)), closes [#1411](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1411) [#1382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1382)
* refactor(all-services): remove empty and unnecessary folder (#1423) ([15c8235](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/15c8235)), closes [#1423](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1423)


### BREAKING CHANGE

* End of life of node v14 and node v12




## <small>4.3.1 (2023-05-11)</small>

* fix(payment-service): added exports (#1420) ([ddfef35](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/ddfef35)), closes [#1420](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1420)





## 4.3.0 (2023-05-03)

* refactor(all-services): add support for node 18 (#1380) ([c195255](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c195255)), closes [#1380](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1380) [#1359](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1359)
* chore(all-services): update license and copyright headers (#1405) ([7493640](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/7493640)), closes [#1405](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1405)
* feat(scheduler-service): add configurable audit log support (#1404) ([97fd47b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/97fd47b)), closes [#1404](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1404) [#1368](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1368)





## 4.2.0 (2023-04-27)

* chore(deps): Loopback and sourceloop version update (#1393) ([ef40a1d](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/ef40a1d)), closes [#1393](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1393) [#1392](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1392)
* feat(video-conferencing-service): add audit log mixin in video conferencing service (#1388) ([d4879a3](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d4879a3)), closes [#1388](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1388) [#1368](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1368)





## <small>4.1.18 (2023-04-06)</small>

* fix(cli): changed the opentelemetry packages since they are renamed (#1351) ([9ecb78e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/9ecb78e)), closes [#1351](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1351) [#1347](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1347) [#1347](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1347)
* fix(video-service): fixed the date validation for meeting link generation (#1370) ([cbefa87](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/cbefa87)), closes [#1370](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1370)





## <small>4.1.17 (2023-03-15)</small>

* chore(deps): loopback and sourceloop packages version update (#1348) ([d823ea4](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d823ea4)), closes [#1348](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1348) [#1346](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1346) [#1346](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1346)





## <small>4.1.16 (2023-03-06)</small>

* chore(deps): loopback and sourceloop version update (#1332) ([39e1f7a](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/39e1f7a)), closes [#1332](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1332) [#1331](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1331)





## <small>4.1.15 (2023-02-01)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## <small>4.1.14 (2023-01-31)</small>

* chore(deps): updating the loopback4-authentication package (#1260) ([99887d6](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/99887d6)), closes [#1260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1260) [#1259](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1259) [#1259](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1259)





## <small>4.1.13 (2023-01-20)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## <small>4.1.12 (2023-01-17)</small>

* chore(deps): loopback and sourceloop version update (#1211) ([3086a5b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/3086a5b)), closes [#1211](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1211) [#1206](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1206)
* docs(core): add mkdocs and typedoc configuration (#1193) ([4b348b1](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/4b348b1)), closes [#1193](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1193) [#1192](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1192)





## <small>4.1.11 (2023-01-12)</small>

* chore(deps): loopback and sourceloop version update (#1195) ([ea9bb21](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/ea9bb21)), closes [#1195](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1195) [#1194](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1194) [#1194](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1194)





## <small>4.1.10 (2022-12-07)</small>

* chore(deps): update loopback and sourceloop packages (#1101) ([fc6b432](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/fc6b432)), closes [#1101](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1101) [#1100](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1100)





## <small>4.1.9 (2022-11-25)</small>

* chore(deps): loopback version update in services and packages (#1086) ([478668a](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/478668a)), closes [#1086](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1086)
* chore(video-conferencing-service): minor sonar issue ([e9e0deb](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/e9e0deb)), closes [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)
* refactor(chore): fix sonar code smells (#1063) ([b4dee2c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b4dee2c)), closes [#1063](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1063) [#1052](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1052)





## <small>4.1.8 (2022-10-10)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## <small>4.1.7 (2022-09-26)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## <small>4.1.6 (2022-09-21)</small>

* chore(deps): update loopback4-soft-delete version in services (#1030) ([d386bc1](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d386bc1)), closes [#1030](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1030) [#1026](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1026)





## <small>4.1.5 (2022-09-21)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## <small>4.1.4 (2022-09-20)</small>

* docs(video-conferencing-service): update readme file for video conferencing service. (#1016) ([9e5074d](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/9e5074d)), closes [#1016](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1016) [#1012](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1012)





## <small>4.1.3 (2022-09-12)</small>

* chore(deps): loopback version update for services (#1017) ([9a9d653](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/9a9d653)), closes [#1017](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1017) [#1015](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1015)





## <small>4.1.2 (2022-09-12)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## <small>4.1.1 (2022-09-02)</small>

* chore(deps): fixing typescript version for cli (#1005) ([9e561f2](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/9e561f2)), closes [#1005](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1005) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## 4.1.0 (2022-09-02)

* feat(deps): updated for minor update in loopback4 (#1003) ([b04ebad](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b04ebad)), closes [#1003](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1003) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)





## <small>4.0.10 (2022-08-30)</small>

* chore(deps): ignore angular libraries for release (#998) ([f2a8e8c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/f2a8e8c)), closes [#998](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/998) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## <small>4.0.9 (2022-08-26)</small>

* build(packages): versions update in packages (#979) ([149edf7](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/149edf7)), closes [#979](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/979) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)





## <small>4.0.8 (2022-07-27)</small>

* chore(core): update license, add copywrite to all ts files (#794) ([8753452](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/8753452)), closes [#794](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/794) [#754](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/754)





## <small>4.0.7 (2022-07-11)</small>

* chore(deps): fix vulnerability (#895) ([53004c0](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/53004c0)), closes [#895](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/895) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## <small>4.0.6 (2022-07-06)</small>

* chore: publish release ([3523386](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/3523386))
* refactor(chore): fix sonar code smells (#873) ([347d2f2](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/347d2f2)), closes [#873](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/873)





## <small>4.0.5 (2022-07-06)</small>

* refactor(chore): fix sonar code smells (#873) ([347d2f2](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/347d2f2)), closes [#873](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/873)





## <small>4.0.4 (2022-06-30)</small>

* chore(deps): update lb4 dependencies (#844) ([535ba19](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/535ba19)), closes [#844](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/844)
* perf(chore): sonar issues fix (#859) ([9adb36d](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/9adb36d)), closes [#859](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/859) [#856](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/856) [#856](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/856) [#856](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/856)





## <small>4.0.3 (2022-06-24)</small>

* perf(chore): sonar fixes (#847) ([910cf95](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/910cf95)), closes [#847](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/847) [#845](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/845)





## <small>4.0.2 (2022-05-30)</small>

* chore(deps): update loopback4-authorization in all services (#813) ([44d8e67](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/44d8e67)), closes [#813](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/813) [#754](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/754)





## <small>4.0.1 (2022-05-27)</small>

* chore(deps): changes for release (#809) ([e1a3490](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/e1a3490)), closes [#809](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/809) [#808](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/808)





## 4.0.0 (2022-05-27)

* chore(deps): update all lb4 dependencies (#805) ([572f7ae](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/572f7ae)), closes [#805](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/805) [#754](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/754) [#754](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/754)


### BREAKING CHANGE

* 




## <small>3.1.6 (2022-05-26)</small>

* docs(README): updating readme file for services (#613) ([b761645](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/b761645)), closes [#613](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/613)





## <small>3.1.5 (2022-05-09)</small>

* chore(deps): package lock update after sourceloop core release ([897af0a](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/897af0a)), closes [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)
* chore(deps): upgrade ejs to latest version v3.1.7 (#758) ([cdddb4a](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/cdddb4a)), closes [#758](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/758) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)





## <small>3.1.4 (2022-04-20)</small>

* chore(deps): bump minimist in /services/video-conferencing-service (#632) ([0b47028](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/0b47028)), closes [#632](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/632)
* chore(deps): bump moment in /services/video-conferencing-service (#649) ([7c4ee2f](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/7c4ee2f)), closes [#649](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/649)
* chore(deps): bump urijs in /services/video-conferencing-service (#682) ([2266111](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/2266111)), closes [#682](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/682)
* chore(deps): update all deps to latest version and solve security vulnerabilities (#689) ([30ee331](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/30ee331)), closes [#689](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/689)





## <small>3.1.3 (2022-03-30)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## <small>3.1.2 (2022-03-13)</small>

* chore(deps): bump urijs in /services/video-conferencing-service (#593) ([68ea7e3](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/68ea7e3)), closes [#593](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/593)





## <small>3.1.1 (2022-03-06)</small>

* fix(chore): update package dependencies to latest version (#577) ([bb04c18](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/bb04c18)), closes [#577](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/577)
* chore(deps): bump urijs in /services/video-conferencing-service (#546) ([ddb727d](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/ddb727d)), closes [#546](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/546)





## 3.1.0 (2022-02-13)

* feat(video-conferencing-service): add-twilio (#492) ([4f5d345](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/4f5d345)), closes [#492](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/492)
* chore(deps): bump follow-redirects (#516) ([44b0e0c](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/44b0e0c)), closes [#516](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/516)





## <small>3.0.3 (2022-01-28)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## <small>3.0.2 (2022-01-16)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## <small>3.0.1 (2021-12-26)</small>

* fix(core): fix versions in package locks and update references in tsconfig ([36b563e](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/36b563e)), closes [#0](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/0)





## 3.0.0 (2021-12-26)

* feat(core): add support for node.js v17 and upgrade to @loopback/cli v3 ([4115b6c](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/4115b6c)), closes [#0](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/0)
* fix(docs): add badge for node and npm version ([caaa1bd](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/caaa1bd))


### BREAKING CHANGE

* drop support for node.js v10




## 2.0.0 (2021-12-17)

* fix(core): upgrade all deps (#438) ([c52b7f1](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/c52b7f1)), closes [#438](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/438)
* fix(docs): added badges ([a66ed14](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/a66ed14))
* feat(sandbox): example for feature toggle service (#398) ([9410472](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/9410472)), closes [#398](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/398) [#396](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/396) [#396](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/396) [#396](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/396) [#396](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/396) [#396](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/396) [#396](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/396)


### BREAKING CHANGE

* bump major versions




## <small>1.3.4 (2021-11-11)</small>

* chore(deps): bump validator in /services/video-conferencing-service (#407) ([e63a2a5](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/e63a2a5)), closes [#407](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/407)





## <small>1.3.3 (2021-11-09)</small>

* refactor(authentication-service): version bump in all services for release (#418) ([0808265](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0808265)), closes [#418](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/418) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)





## <small>1.3.1 (2021-11-09)</small>

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## 1.3.0 (2021-10-24)

* feat(core): new service for feature toggle (#339) ([70d5285](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/70d5285)), closes [#339](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/339)
* chore(deps): bump axios in /services/video-conferencing-service (#337) ([0b67c0a](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0b67c0a)), closes [#337](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/337)
* chore(deps): bump i in /services/video-conferencing-service (#350) ([b39e85c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b39e85c)), closes [#350](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/350)
* chore(deps): bump passport-oauth2 (#369) ([d68582b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d68582b)), closes [#369](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/369)
* fix(video-conferencing-service): add reusability (#330) ([12b7c8c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/12b7c8c)), closes [#330](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/330)





## <small>1.2.3 (2021-09-12)</small>

* chore(deps): bump path-parse in /services/video-conferencing-service (#300) ([9de4906](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/9de4906)), closes [#300](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/300)





## <small>1.2.2 (2021-08-02)</small>

* fix(scheduler-service): update openapi for video and scheduler service ([836e291](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/836e291)), closes [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)
* docs(schedular-service and video-conferencing-service): update README.md (#277) ([1257784](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/1257784)), closes [#277](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/277)





## <small>1.2.1 (2021-07-24)</small>

* fix(core): upgrade loopback4-soft-delete ([f653e0c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/f653e0c)), closes [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)
* chore(deps): bump urijs in /services/video-conferencing-service (#273) ([1924c6c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/1924c6c)), closes [#273](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/273)





## 1.2.0 (2021-07-14)

* fix(core): update loopback4-soft-delete ([8c35fef](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/8c35fef)), closes [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)
* docs(all-services): fix readme of all services (#245) ([b8937fa](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b8937fa)), closes [#245](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/245) [#211](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/211)
* feat(authentication-service): apple-oauth2 (#243) ([98fdb0f](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/98fdb0f)), closes [#243](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/243)
* feat(authentication-service): facebook oauth added (#247) ([3c3cae8](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/3c3cae8)), closes [#247](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/247)
* perf(all services): added security property in all the controllers an… (#232) ([e37a5a1](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/e37a5a1)), closes [#232](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/232)





## 1.1.0 (2021-06-14)

* fix(core): all packages updated (#214) ([8f15aaa](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/8f15aaa)), closes [#214](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/214)
* fix(core): open api docs update ([9b7cb69](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/9b7cb69)), closes [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)
* fix(video-conferencing-service): add more exports (#221) ([3fe4154](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/3fe4154)), closes [#221](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/221)
* fix(video-conferencing-service): fixed missing exports (#220) ([5baf4af](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5baf4af)), closes [#220](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/220) [#219](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/219)
* feat(user-onboarding): base code for user-onboarding lib (#203) ([8d4d19b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/8d4d19b)), closes [#203](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/203)
* docs: add openapi spec docs in examples and improve the docs in services (#215) ([baec0f1](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/baec0f1)), closes [#215](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/215)





## 1.0.0 (2021-05-12)

**Note:** Version bump only for package @sourceloop/video-conferencing-service





## 1.0.0-alpha.31 (2021-05-12)

* fix(authentication-service): fixed env defaults issues in migrations (#185) ([6f1ef17](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/6f1ef17)), closes [#185](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/185)
* fix(authentication-service): fixed version of loopback packages in all services (#191) ([7eb9a60](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/7eb9a60)), closes [#191](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/191)
* fix(authentication-service): moved db-migrate to dev dependencies (#180) ([7b11068](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/7b11068)), closes [#180](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/180)
* feat(sandbox): added video conferencing example (#178) ([6d77c9a](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/6d77c9a)), closes [#178](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/178)





# [1.0.0-alpha.30](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.29...@sourceloop/video-conferencing-service@1.0.0-alpha.30) (2021-03-17)


### Bug Fixes

* **video-conferencing-service:** fix package lock ([ae84ca4](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/ae84ca4c276c495ff7eec12f05804f74b4473669))





# [1.0.0-alpha.29](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.28...@sourceloop/video-conferencing-service@1.0.0-alpha.29) (2021-02-06)

**Note:** Version bump only for package @sourceloop/video-conferencing-service





# [1.0.0-alpha.28](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.27...@sourceloop/video-conferencing-service@1.0.0-alpha.28) (2021-02-04)

**Note:** Version bump only for package @sourceloop/video-conferencing-service





# [1.0.0-alpha.27](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.26...@sourceloop/video-conferencing-service@1.0.0-alpha.27) (2021-02-01)

**Note:** Version bump only for package @sourceloop/video-conferencing-service





# [1.0.0-alpha.26](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.25...@sourceloop/video-conferencing-service@1.0.0-alpha.26) (2021-01-19)

**Note:** Version bump only for package @sourceloop/video-conferencing-service





# [1.0.0-alpha.25](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.24...@sourceloop/video-conferencing-service@1.0.0-alpha.25) (2020-12-30)

**Note:** Version bump only for package @sourceloop/video-conferencing-service





# [1.0.0-alpha.24](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.23...@sourceloop/video-conferencing-service@1.0.0-alpha.24) (2020-12-30)

**Note:** Version bump only for package @sourceloop/video-conferencing-service





# [1.0.0-alpha.23](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.22...@sourceloop/video-conferencing-service@1.0.0-alpha.23) (2020-12-22)

**Note:** Version bump only for package @sourceloop/video-conferencing-service





# [1.0.0-alpha.22](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.21...@sourceloop/video-conferencing-service@1.0.0-alpha.22) (2020-12-18)


### Features

* **core:** added helmet, rate limit in sequence when respective configs are present ([#101](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/101)) ([cbcc00c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/cbcc00ca058299c284aa8a6857ccf73ed0621536))





# [1.0.0-alpha.21](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.20...@sourceloop/video-conferencing-service@1.0.0-alpha.21) (2020-12-08)

**Note:** Version bump only for package @sourceloop/video-conferencing-service





# [1.0.0-alpha.20](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.19...@sourceloop/video-conferencing-service@1.0.0-alpha.20) (2020-12-07)

**Note:** Version bump only for package @sourceloop/video-conferencing-service





# [1.0.0-alpha.19](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.18...@sourceloop/video-conferencing-service@1.0.0-alpha.19) (2020-11-17)

**Note:** Version bump only for package @sourceloop/video-conferencing-service





# [1.0.0-alpha.18](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.17...@sourceloop/video-conferencing-service@1.0.0-alpha.18) (2020-11-15)


### Bug Fixes

* **video-conferencing-service:** Casbin fix ([#94](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/94)) ([f80d33d](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/f80d33ddcff51bb6c4c5537bf6604f9cfe929409))


### Features

* **authentication-service:** LB4-Authorization dependancy upgrade ([#92](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/92)) ([6541ad1](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/6541ad1c68c5d764f1ef211b0c6d77b263a1520f))


### BREAKING CHANGES

* **video-conferencing-service:** updated loopback4-authorization

RPMS-413

* fix(video-conferencing-service): fixed lint issues

RPMS-413

Co-authored-by: Mudassir Lakdawala <mudassirlakdawala7@gmail.com>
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





# [1.0.0-alpha.17](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.16...@sourceloop/video-conferencing-service@1.0.0-alpha.17) (2020-10-19)

**Note:** Version bump only for package @sourceloop/video-conferencing-service





# [1.0.0-alpha.16](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.15...@sourceloop/video-conferencing-service@1.0.0-alpha.16) (2020-10-15)


### Bug Fixes

* **in-mail-service:** fix test script ([aacc353](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/aacc35397e8b3cd6be55d6b9b672e66ad4f1d7b2))





# [1.0.0-alpha.15](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.14...@sourceloop/video-conferencing-service@1.0.0-alpha.15) (2020-10-08)


### Features

* **core:** add security spec for open api spec generation ([d803457](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d8034578131d43ec911f4dfc7db605317bf4fb58))





# [1.0.0-alpha.14](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.13...@sourceloop/video-conferencing-service@1.0.0-alpha.14) (2020-09-25)

**Note:** Version bump only for package @sourceloop/video-conferencing-service





# [1.0.0-alpha.13](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.12...@sourceloop/video-conferencing-service@1.0.0-alpha.13) (2020-09-18)


### Features

* **core:** make initialisation object of i18n configurable ([#57](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/57)) ([41a3c41](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/41a3c41b8a1fb961ec03088eaad31dee94ee242b))






# [1.0.0-alpha.12](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.11...@sourceloop/video-conferencing-service@1.0.0-alpha.12) (2020-08-28)

**Note:** Version bump only for package @sourceloop/video-conferencing-service





# [1.0.0-alpha.11](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.10...@sourceloop/video-conferencing-service@1.0.0-alpha.11) (2020-08-12)


### Features

* **video-conferencing-service:** add PATCH /session/{meetingLink} API to edit meeting details and add unit tests ([#62](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/62)) ([9ce9a2a](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/9ce9a2aa2ef629163fe38e476fbbde81563aee2f))


### Reverts

* Revert "chore: publish release" ([643209b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/643209b46d2611a696fed91bdc4a153bf8d24f96))





# [1.0.0-alpha.10](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.9...@sourceloop/video-conferencing-service@1.0.0-alpha.10) (2020-08-07)

**Note:** Version bump only for package @sourceloop/video-conferencing-service





# [1.0.0-alpha.9](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.8...@sourceloop/video-conferencing-service@1.0.0-alpha.9) (2020-07-20)

**Note:** Version bump only for package @sourceloop/video-conferencing-service





# [1.0.0-alpha.8](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.7...@sourceloop/video-conferencing-service@1.0.0-alpha.8) (2020-07-20)

**Note:** Version bump only for package @sourceloop/video-conferencing-service





# [1.0.0-alpha.7](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.6...@sourceloop/video-conferencing-service@1.0.0-alpha.7) (2020-07-19)

**Note:** Version bump only for package @sourceloop/video-conferencing-service





# [1.0.0-alpha.6](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.5...@sourceloop/video-conferencing-service@1.0.0-alpha.6) (2020-07-16)


### Features

* **authentication-service:** add auth service to source loop catalog ([909f304](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/909f304dc056a08cf0dfcfdbabe400ca6e1aa9ee))
* **video-conferencing-service:** SFO-103,SFO-107 implement GET attendee list, allow webhook to handle more events ([#44](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/44)) ([e2b7fad](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/e2b7fad2ac821cbb6865bde5a208243e742094e6))





# [1.0.0-alpha.5](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.4...@sourceloop/video-conferencing-service@1.0.0-alpha.5) (2020-07-08)

**Note:** Version bump only for package @sourceloop/video-conferencing-service





# [1.0.0-alpha.4](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.3...@sourceloop/video-conferencing-service@1.0.0-alpha.4) (2020-06-30)

**Note:** Version bump only for package @sourceloop/video-conferencing-service





# [1.0.0-alpha.3](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.2...@sourceloop/video-conferencing-service@1.0.0-alpha.3) (2020-06-26)

**Note:** Version bump only for package @sourceloop/video-conferencing-service





# [1.0.0-alpha.2](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.1...@sourceloop/video-conferencing-service@1.0.0-alpha.2) (2020-06-25)

**Note:** Version bump only for package @sourceloop/video-conferencing-service





# [1.0.0-alpha.1](https://github.com/sourcefuse/loopback4-microservice-catalog/compare/@sourceloop/video-conferencing-service@1.0.0-alpha.0...@sourceloop/video-conferencing-service@1.0.0-alpha.1) (2020-06-22)


### Bug Fixes

* **video-conferencing-service:** fix session APIs - DB and webhook issues and some refactoring ([#21](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/21)) ([bb4cb97](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/bb4cb976cbbb954f7537e361d68d4ad89dd019ed))
* **video-conferencing-service:** sonar fix ([#17](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/17)) ([ef2aff1](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/ef2aff1d5e0fbb9ea521c554aaec316cd2ae4a4b))


### Features

* **video-conferencing-service:** add session webhooks and apis for upload target. Add more unit tests (SFO-64, SFO-65) ([#14](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/14)) ([010b38c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/010b38c0587bcb0a8f8e14c85956a56067b6037d)), closes [#13](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/13)
* **video-conferencing-service:** SFO-51 Session and archive APIs and unit tests ([#11](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/11)) ([f00ece0](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/f00ece0e78e65a0242cd29aea0590b00ce181261))





# 1.0.0-alpha.0 (2020-06-11)


### Features

* **core:** change scope ([d4bf68a](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d4bf68a64da546e47519fbd479b41f7d41e3489d))
* **sandbox-testing:** add sandbox for testing ([296279c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/296279cbeeea2409d2959b48252c48b7891aea3c))
* **video-conferencing-service:** SFO-48 Project Setup, sonar fixes and file indentation ([#3](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/3)) ([e9b21c1](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/e9b21c142d32797d07f53fd1c241a7fa6a30f74b))


### BREAKING CHANGES

* **sandbox-testing:** Fixed binding errors in core sequence

SFO-20
* **core:** scope for all packages changed

SFO-20
