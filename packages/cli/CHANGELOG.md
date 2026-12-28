# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## 15.0.0 (2026-12-22)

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




## <small>14.0.3 (2026-12-08)</small>

* fix(deps): resolve trivy and npm audit failures from new cves (#2665) ([2f67405](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/2f67405)), closes [#2665](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2665) [#2664](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2664) [#2664](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2664)





## <small>14.0.2 (2026-11-19)</small>

* fix(cli): ignore node_modules/.bin in nft trace (#2632) ([0ece5ee](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0ece5ee)), closes [#2632](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2632)
* fix(deps): bump node to 24.22.3 for november 2026 security release (#2657) ([532da2b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/532da2b)), closes [#2657](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2657)
* fix(deps): clear high- and medium-severity dependabot, trivy and vantage findings (#2639) ([c92481c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c92481c)), closes [#2639](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2639)





## <small>14.0.1 (2026-10-30)</small>

* chore(deps): bump node to 24 in sandboxes and raise cli engines to >=22 (#2626) ([0e73bdc](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0e73bdc)), closes [#2626](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2626)
* fix(deps): resolve high/critical trivy vulnerabilities (#2629) ([2e43b15](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/2e43b15)), closes [#2629](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2629) [#2628](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2628)
* fix(deps): resolve trivy handlebars and msgpack5 vulnerabilities (#2622) ([75fa209](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/75fa209)), closes [#2622](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2622) [#2621](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2621)
* fix(sonar): clear master gate blockers (S134 nesting, S6544 scaffold end) (#2619) ([2404716](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/2404716)), closes [#2619](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2619)
* fix(sonar): resolve async-without-await issues and jenkinsfile nesting (#2618) ([e170997](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/e170997)), closes [#2618](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2618)





## 14.0.0 (2026-10-08)

* fix(deps): force simple-git ^4.0.2 to clear critical audit CVEs (#2617) ([1659161](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/1659161)), closes [#2617](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2617)
* fix(deps): resolve trivy high-severity vulnerabilities (#2616) ([8f9b03e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/8f9b03e)), closes [#2616](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2616)
* fix(sandbox): resolve trivy vulnerability findings in sandbox services (#2615) ([c262018](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c262018)), closes [#2615](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2615)
* feat(cli): add code, traced and legacy docker builds to generators (#2614) ([a6bb6ce](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/a6bb6ce)), closes [#2614](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2614)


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




## <small>13.1.1 (2026-09-10)</small>

* refactor(all-services): resolve SonarCloud overall-code backlog (#2607) ([85463f5](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/85463f5)), closes [#2607](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2607) [#2607](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2607)
* refactor(all-services): resolve sonarcloud reliability and security issues (#2604) ([c3a9ed1](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c3a9ed1)), closes [#2604](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2604) [#2603](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2603) [#2603](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2603)
* refactor(cli): exclude microservice dockerfile template from sonar (#2608) ([89909c1](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/89909c1)), closes [#2608](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2608) [#2607](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2607)
* fix(ci-cd): bump github actions to node 24 runtimes (#2602) ([057812b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/057812b)), closes [#2602](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2602) [#2601](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2601)





## 13.1.0 (2026-08-16)

* fix(cli): pin trivy-action to commit sha in scaffold template (#2598) ([f1b989a](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/f1b989a)), closes [#2598](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2598) [#2597](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2597)
* feat(cache): add sequelize support (#2554) ([d724198](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d724198)), closes [#2554](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2554) [#2552](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2552) [#2552](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2552) [#2552](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2552)





## 13.0.0 (2026-06-19)

* refactor(deps): update catalog extension to latest version (#2565) ([d2c2fd8](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d2c2fd8)), closes [#2565](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2565) [#2564](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2564)
* chore(deps): upgrade catalog dependencies to latest versions (#2521) ([f5ecddf](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/f5ecddf)), closes [#2521](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2521) [#2510](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2510) [#2510](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2510) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00) [#2510](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2510) [#2510](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2510)
* Race condition (TOCTOU) issue fix (#2522) ([cedd708](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/cedd708)), closes [#2522](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2522) [#2504](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2504) [#2504](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2504) [#2504](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2504) [#2504](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2504) [#2504](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2504)


### BREAKING CHANGE

* yes
* yes
* YES




## <small>12.2.6 (2026-03-09)</small>

* fix(cli): fix the vulnerabilities in cli (#2443) ([b2b7351](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b2b7351)), closes [#2443](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2443) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## <small>12.2.5 (2026-02-20)</small>

* fix(cli): replace swagger-stats to swagger-stats-sf (#2437) ([832c180](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/832c180)), closes [#2437](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2437)
* fix(cli): skipping optional docker prefix should not causes invalid package name (#2436) ([5d97f56](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5d97f56)), closes [#2436](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2436) [#2420](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2420)





## <small>12.2.4 (2026-02-06)</small>

* revert(chore): downgrade tar due to lerna release incompatibility (#2406)2 ([100563e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/100563e)), closes [#2406](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2406) [#2405](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2405) [#2405](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2405) [#2405](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2405)





## <small>12.2.3 (2026-01-29)</small>

* fix(workflows): fix lerna publish by disabling scripts and husky in CI (#2401) ([fec0945](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/fec0945)), closes [#2401](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2401) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## <small>12.2.2 (2026-01-28)</small>

* chore(deps): update hono from v4.11.3 to fix high severity (#2393) ([4079b1b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/4079b1b)), closes [#2393](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2393) [#2392](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2392) [#2392](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2392) [#2392](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2392) [#2392](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2392)





## <small>12.2.1 (2026-01-02)</small>

* chore(deps): fix vulnerability (#2391) ([b82fef5](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b82fef5)), closes [#2391](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2391) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## 12.2.0 (2025-12-23)

* feat(cli): Add unified Angular/React support with MCP integration and bug fixes (#2359) ([cc69c8d](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/cc69c8d)), closes [#2359](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2359) [#2362](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2362) [#2365](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2365) [#2365](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2365) [#2369](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2369)
* fix(cli): vulnerability fix for all services (#2383) ([6e025fd](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/6e025fd)), closes [#2383](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2383) [#2382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2382) [#2382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2382) [#2382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2382) [#2382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2382) [#2382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2382) [#2382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2382) [#2382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2382)





## 12.1.0 (2025-11-26)

* feat(cli): add arc saas support in cli (#2271) ([1a0540c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/1a0540c)), closes [#2271](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2271) [#2270](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2270) [#2270](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2270)





## 12.0.0 (2025-09-21)

* feat(chore): packages upgrade in CLI (#2349) ([3ad75c2](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/3ad75c2)), closes [#2349](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2349) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323)
* refactor(chore): loopback packages version upgrade (#2328) ([a728c9b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/a728c9b)), closes [#2328](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2328) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323)


### BREAKING CHANGE

* YES
* YES
* YES
* YES




## 11.1.0 (2025-08-26)

* feat(cli): add support for reporting-service (#2319) ([a25d89b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/a25d89b)), closes [#2319](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2319) [#2315](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2315)





## <small>11.0.1 (2025-08-25)</small>

* refactor(chore): sonar issues fix (#2313) ([937bfbe](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/937bfbe)), closes [#2313](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2313)





## 11.0.0 (2025-08-06)

* refactor(chore): fix sonarqube issues (#2306) ([314d351](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/314d351)), closes [#2306](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2306) [#2302](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2302) [#2302](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2302) [#2302](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2302) [#2302](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2302)
* fix(authentication-service):  added cache layer to the jwks implementation (#2241) ([b90e01d](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b90e01d)), closes [#2241](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2241)
* fix(cli): links update in readme file (#2305) ([ba66f23](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/ba66f23)), closes [#2305](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2305) [#2304](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2304) [#2304](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2304) [#2304](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2304)


### BREAKING CHANGE

* issue-2034




## 10.2.0 (2025-07-14)

* feat(ci-cd): add trivy scan in scaffold CLI (#2297) ([35fea2e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/35fea2e)), closes [#2297](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2297) [#2296](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2296) [#2296](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2296)
* feat(cli): update node version in microservice template (#2295) ([8bdd270](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/8bdd270)), closes [#2295](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2295) [#2294](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2294)





## 10.1.0 (2025-07-04)

* fix(cli): remove unnecessary file (#2290) ([7ebdab0](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/7ebdab0)), closes [#2290](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2290) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)
* feat(cli): add mcp server command (#2282) ([17c1238](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/17c1238)), closes [#2282](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2282) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)





## <small>10.0.1 (2025-07-03)</small>

* refactor(chore): fix sonarqube issues (#2288) ([3dc9655](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/3dc9655)), closes [#2288](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2288) [#2287](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2287)





## 10.0.0 (2025-06-11)

* refactor(chore): standardize node version to >=20 (#2263) ([0c9e42e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0c9e42e)), closes [#2263](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2263) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260)
* feat(chore): support arc as an additional CLI entry point (#2269) ([7956415](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/7956415)), closes [#2269](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2269) [#2268](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2268) [#2268](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2268) [#2268](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2268) [#2268](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2268) [#2268](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2268)
* fix(all-services): sonar issues (#2253) ([f2102cb](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/f2102cb)), closes [#2253](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2253) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252) [#2252](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2252)


### BREAKING CHANGE

* node version 18 is no longer supported
* node version 18 is no longer supported
* node version 18 is no longer supported
* node version 18 is no longer supported
* node vesion 18 is no longer supported




## <small>9.2.3 (2025-01-07)</small>

* chore(cli): cli template dependecy version update (#2231) ([50dfc15](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/50dfc15)), closes [#2231](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2231) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)





## <small>9.2.2 (2025-01-07)</small>

* chore(deps): version update (#2227) ([6d6b00e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/6d6b00e)), closes [#2227](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2227)





## <small>9.2.1 (2024-12-20)</small>

* chore(cli): update template dependencies of cli (#2222) ([597f05d](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/597f05d)), closes [#2222](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2222)
* fix(cli): add host in env of default test cases of scaffolded service (#2220) ([7a3c952](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/7a3c952)), closes [#2220](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2220)





## 9.2.0 (2024-11-22)

*  fix(cli): update the developing.md.tpl in @sourceloop/cli while scaffolding (#2213) ([b54465a](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b54465a)), closes [#2213](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2213)
* refactor(cli): add helmpath option in scaffold command (#2204) ([78a0875](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/78a0875)), closes [#2204](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2204) [#2199](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2199)
* feat(cli): add gitHub actions for coverage in scaffold command (#2202) ([b3069d4](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b3069d4)), closes [#2202](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2202) [#2201](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2201)
* fix(cli): scaffold bugs (#2214) ([e46d256](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/e46d256)), closes [#2214](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2214) [#2211](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2211)





## <small>9.1.2 (2024-10-16)</small>

* chore(ci-cd): resolve sonar issues (#2179) ([12ec556](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/12ec556)), closes [#2179](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2179) [#2177](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2177) [#2177](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2177)





## <small>9.1.1 (2024-10-04)</small>

* chore(cli): update cli template deps (#2172) ([921e59c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/921e59c)), closes [#2172](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2172) [#2104](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2104)





## 9.1.0 (2024-08-14)

* feat(cli): add support for jenkinsfile template in sl scaffold (#2152) ([8100aa7](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/8100aa7)), closes [#2152](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2152) [#2149](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2149) [#2149](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2149)
* fix(cli): add updated .eslintrc file for microservices (#2151) ([11826e3](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/11826e3)), closes [#2151](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2151) [#2149](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2149)





## <small>9.0.2 (2024-08-05)</small>

* chore(all-services): ping api in sandbox examples (#2134) ([b69cda1](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b69cda1)), closes [#2134](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2134) [#2133](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2133) [#2133](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2133)
* fix(deps): fix sonar issues (#2127) ([f226bc7](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/f226bc7)), closes [#2127](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2127)





## <small>9.0.1 (2024-06-28)</small>

* fix(cli): add docs folder while scaffolding (#2121) ([a67076a](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/a67076a)), closes [#2121](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2121) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)
* chore(cli): update cli template dependencies (#2113) ([da660d4](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/da660d4)), closes [#2113](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2113) [#2104](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2104)





## 9.0.0 (2024-05-07)

* feat(all-services): update core package in all services (#2091) ([8b1703f](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/8b1703f)), closes [#2091](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2091) [#2077](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2077) [#2077](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2077)


### BREAKING CHANGE

* update the core major version
* Updated core package




## <small>8.0.1 (2024-04-02)</small>

* chore(deps): template dependencies version update (#2066) ([89521dd](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/89521dd)), closes [#2066](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2066) [#2064](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2064)





## 8.0.0 (2024-03-26)

* feat(deps): update template dependencies (#2047) ([75fc35e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/75fc35e)), closes [#2047](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2047) [#2045](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2045) [#2045](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2045)


### BREAKING CHANGE

* loopback and sourceloop versions update
* major version updates




## <small>7.2.2 (2024-03-06)</small>

* fix(all-services): fix sonar issues in all services (#2018) ([33dfa77](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/33dfa77)), closes [#2018](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2018) [#2013](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2013)
* fix(all-services): fix the pending sonar issues in all services (#2025) ([b2f6dc3](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b2f6dc3)), closes [#2025](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2025) [#2013](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2013)
* fix(cli): make cicd operational while scaffolding via cli (#1975) ([2bcadcf](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/2bcadcf)), closes [#1975](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1975)
* chore(all-services): sonar fix (#2014) ([55c5b02](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/55c5b02)), closes [#2014](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2014) [#2013](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2013) [#2013](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2013)
* chore(cli): update template dependencies (#2009) ([0936c62](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0936c62)), closes [#2009](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2009) [#1929](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1929)





## <small>7.2.1 (2024-02-02)</small>

* chore(deps): update cli template version  (#1959) ([b33186d](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b33186d)), closes [#1959](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1959) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)
* chore(deps): update survey sevice in cli template (#1964) ([dd8c9ce](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/dd8c9ce)), closes [#1964](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1964) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## 7.2.0 (2024-02-02)

* fix(cli): proper error message when microservice command not run from root folder (#1961) ([3ea4325](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/3ea4325)), closes [#1961](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1961) [#1956](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1956)
* feat(cli): add task service (#1933) ([6144832](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/6144832)), closes [#1933](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1933) [#1932](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1932)





## <small>7.1.4 (2024-01-24)</small>

* chore(deps): update cli to latest template deps (#1946) ([bb68b29](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/bb68b29)), closes [#1946](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1946) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## <small>7.1.3 (2024-01-19)</small>

* chore(cli): update cli templete deps to latest (#1930) ([95a6698](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/95a6698)), closes [#1930](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1930) [#1929](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1929)





## <small>7.1.2 (2024-01-19)</small>

* chore(deps): update sourceloop and loopback packages version (#1928) ([d9d1b20](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d9d1b20)), closes [#1928](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1928) [#1903](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1903)





## <small>7.1.1 (2024-01-17)</small>

* fix(cli): github action failing in microservice scaffold - backstage (#1909) ([fc20b44](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/fc20b44)), closes [#1909](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1909)





## 7.1.0 (2024-01-12)

* feat(cli): add sequelize flag in cli (#1904) ([33cf422](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/33cf422)), closes [#1904](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1904) [#1815](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1815) [#1815](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1815) [#1815](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1815)





## 7.0.0 (2024-01-09)

* fix(cli): update the deps to latest (#1900) ([b56ee7a](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b56ee7a)), closes [#1900](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1900) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)
* feat(notification-service): Implementation of notification grouping feature (#1829) ([6cd37dd](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/6cd37dd)), closes [#1829](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1829) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806)


### BREAKING CHANGE

* Change
rebasing with master branch

MIGRATION CHANGE:
migration-20231128083406- rebasing with master branch
* rebasing with master
* rebasing with master




## 6.1.0 (2024-01-01)

* feat(cli): support for mysql scripts based on connector selected (#1882) ([ca8f972](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/ca8f972)), closes [#1882](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1882) [#1837](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1837)





## <small>6.0.3 (2023-12-19)</small>

* fix(deps): update the cli template dependencies to latest (#1850) ([fad5e74](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/fad5e74)), closes [#1850](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1850) [#1849](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1849)
* chore(all-services): fix sonar code smell overall (#1841) ([0fe4492](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0fe4492)), closes [#1841](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1841) [#1840](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1840)





## <small>6.0.2 (2023-12-08)</small>

* fix(cli): update the migration scripts and docker build (#1835) ([b23d969](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b23d969)), closes [#1835](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1835) [#1832](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1832) [#1834](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1834) [#1834](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1834)
* fix(cli): update the migration scripts as per workspaces (#1833) ([cb7e236](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/cb7e236)), closes [#1833](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1833) [#1832](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1832) [#1834](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1834)





## <small>6.0.1 (2023-12-08)</small>

* fix(cli): change the npm ci to npm i in docker file of microservice (#1831) ([0f3f14f](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0f3f14f)), closes [#1831](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1831) [#1830](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1830)





## 6.0.0 (2023-12-07)

* feat(deps): update to latest loopback 4 authentication version (#1826) ([5b827fc](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5b827fc)), closes [#1826](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1826) [#1825](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1825) [#1825](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1825)


### BREAKING CHANGE

* breaking version update
* optional dependencies need to bind required providers




## <small>5.0.1 (2023-11-23)</small>

* refactor(cli): make flow async (#1810) ([7b889b0](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/7b889b0)), closes [#1810](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1810) [#1792](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1792) [#1792](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1792)





## 5.0.0 (2023-11-10)

* fix(cli): extra commit to bump version (#1802) ([592678e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/592678e)), closes [#1802](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1802) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)
* feat(cli):make sourceloop cli compatible with npm workspaces (#1761) ([6026554](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/6026554)), closes [#1761](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1761) [#1695](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1695)
* feat(chore): migrate to use npm workspaces (#1684) ([72d8f6e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/72d8f6e)), closes [#1684](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1684) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673)
* feat(cli): add survey-service in cli (#1788) ([abcec6d](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/abcec6d)), closes [#1788](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1788) [#1782](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1782)
* feat(cli): integrate git secrets in cli (#1800) ([69b1357](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/69b1357)), closes [#1800](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1800) [#1794](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1794)
* feat(cli): upgrade survey-service version in cli (#1801) ([afccc32](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/afccc32)), closes [#1801](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1801) [#1797](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1797)


### BREAKING CHANGE

* lerna bootstrap command will not be supported
* lerna bootstrap command will not be supported
* lerna bootstrap command will not be supported
* lerna bootstrap will not be supported
* lerna bootstrap will not be supported
* make workspaces compliant
* microservice command will generate according to workspace




## <small>4.2.1 (2023-10-19)</small>

* revert(cli): remove cdk flag from microservice command (#1721) ([bac0866](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/bac0866)), closes [#1721](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1721) [#1710](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1710)





## 4.2.0 (2023-10-05)

* feat(cli): add cdk command in cli (#1705) ([ffaeec4](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/ffaeec4)), closes [#1705](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1705) [#1664](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1664) [#1664](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1664) [#1664](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1664)





## <small>4.1.5 (2023-10-05)</small>

* chore(cli): upgrade node version to 18 for sourceloop cli (#1707) ([7ab9a63](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/7ab9a63)), closes [#1707](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1707) [#1706](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1706)
* refactor(all-services): remove redundant `posttest` script (#1677) ([4b252cf](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/4b252cf)), closes [#1677](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1677) [#1657](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1657)
* fix(cli):  lambda files should only be generated if opted for cdk (#1699) ([5ac0946](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5ac0946)), closes [#1699](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1699) [#1698](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1698)





## <small>4.1.4 (2023-09-01)</small>

* refactor(all-services): fix sonar code smells (#1602) ([51f1cc3](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/51f1cc3)), closes [#1602](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1602)





## <small>4.1.3 (2023-07-28)</small>

* docs(chore): rewrite sourceloop headers and main readme (#1580) ([1105e3b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/1105e3b)), closes [#1580](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1580)
* refactor(chore): remove useless constructors in all services (#1577) ([8df9f0d](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/8df9f0d)), closes [#1577](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1577)





## <small>4.1.2 (2023-07-18)</small>

* chore(cli): update `templateDependencies` for sourceloop services (#1554) ([c0b934e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c0b934e)), closes [#1554](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1554)





## <small>4.1.1 (2023-07-18)</small>

* chore(deps): sourceloop and loopback version updates (#1552) ([7010428](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/7010428)), closes [#1552](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1552) [#1436](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1436) [#1436](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1436)





## 4.1.0 (2023-07-11)

* feat(cli): add lambda cdk module in authentication service along with option in cli (#1445) ([0200f20](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0200f20)), closes [#1445](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1445) [#1532](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1532)
* chore(deps): combine dependabot updates (#1474) ([c333a9c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c333a9c)), closes [#1474](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1474)
* chore(deps): package lock upgrade (#1519) ([5aaddbf](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5aaddbf)), closes [#1519](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1519)





## <small>4.0.4 (2023-06-10)</small>

* chore(cli): update template deps ([77da538](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/77da538))





## <small>4.0.3 (2023-06-10)</small>

* fix(core): use swagger-stats@0.99.5 statically ([49374ba](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/49374ba)), closes [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)





## <small>4.0.2 (2023-06-09)</small>

* chore(cli): update template dependencies (#1444) ([90ea8a9](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/90ea8a9)), closes [#1444](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1444) [#1433](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1433)





## <small>4.0.1 (2023-06-09)</small>

* chore(cli): update cli template dependencies (#1441) ([5933080](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5933080)), closes [#1441](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1441) [#1433](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1433)





## 4.0.0 (2023-06-08)

* chore(deps): update loopback and sourceloop versions (#1437) ([fafdfd8](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/fafdfd8)), closes [#1437](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1437) [#1436](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1436) [#1436](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1436)
* feat(chore): remove support for node v14,v12 (#1411) ([eda2051](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/eda2051)), closes [#1411](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1411) [#1382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1382)


### BREAKING CHANGE

* End of life of node v14 and node v12




## <small>3.0.15 (2023-06-05)</small>

* chore(cli): update cli template dependencies to latest (#1435) ([ecd4a54](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/ecd4a54)), closes [#1435](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1435) [#1433](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1433)





## <small>3.0.14 (2023-05-03)</small>

* refactor(all-services): add support for node 18 (#1380) ([c195255](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c195255)), closes [#1380](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1380) [#1359](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1359)
* refactor(chore): fix sonar code smells (#1402) ([9244178](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/9244178)), closes [#1402](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1402)
* chore(all-services): update license and copyright headers (#1405) ([7493640](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/7493640)), closes [#1405](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1405)





## <small>3.0.13 (2023-04-17)</small>

* fix(cli): add help plugin as main deps (#1379) ([498be71](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/498be71)), closes [#1379](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1379) [#1378](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1378)





## <small>3.0.12 (2023-03-28)</small>

* fix(cli): use node's fs to verify if a folder exists instead of yeoman's fs (#1363) ([74c2db9](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/74c2db9)), closes [#1363](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1363) [#1358](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1358)





## <small>3.0.11 (2023-03-21)</small>

* fix(cli): changed the opentelemetry packages since they are renamed (#1351) ([9ecb78e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/9ecb78e)), closes [#1351](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1351) [#1347](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1347) [#1347](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1347)





## <small>3.0.10 (2023-03-15)</small>

* chore(deps): loopback and sourceloop packages version update (#1348) ([d823ea4](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d823ea4)), closes [#1348](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1348) [#1346](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1346) [#1346](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1346)
* fix(cli): error handling if the base service does not have migrations (#1128) ([d21b1c1](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d21b1c1)), closes [#1128](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1128) [#1053](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1053)





## <small>3.0.9 (2023-03-06)</small>

* chore(deps): loopback and sourceloop version update (#1332) ([39e1f7a](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/39e1f7a)), closes [#1332](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1332) [#1331](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1331)





## <small>3.0.8 (2023-02-01)</small>

* chore(cli): update the cli template dependencies to the latest (#1262) ([b44c542](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b44c542)), closes [#1262](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1262) [#1261](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1261)





## <small>3.0.7 (2023-01-23)</small>

* chore(cli): update cli with latest dependencies (#1222) ([8a63596](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/8a63596)), closes [#1222](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1222) [#1221](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1221)





## <small>3.0.6 (2023-01-17)</small>

* chore(cli): update template dependencies of sourceloop cli (#1214) ([a4e0123](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/a4e0123)), closes [#1214](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1214) [#1213](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1213)





## <small>3.0.5 (2023-01-17)</small>

* chore(deps): loopback and sourceloop version update (#1211) ([3086a5b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/3086a5b)), closes [#1211](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1211) [#1206](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1206)
* docs(core): add mkdocs and typedoc configuration (#1193) ([4b348b1](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/4b348b1)), closes [#1193](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1193) [#1192](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1192)
* fix(cli): can generate multiple local packages using extension comamnd (#1129) ([a970216](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/a970216)), closes [#1129](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1129) [#1074](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1074)





## <small>3.0.4 (2023-01-12)</small>

* chore(cli): update template dependencies in sl cli (#1197) ([5302be5](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5302be5)), closes [#1197](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1197) [#1196](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1196)





## <small>3.0.3 (2023-01-12)</small>

* chore(deps): loopback and sourceloop version update (#1195) ([ea9bb21](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/ea9bb21)), closes [#1195](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1195) [#1194](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1194) [#1194](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1194)





## <small>3.0.2 (2022-12-21)</small>

* chore(deps): update cli template dependencies (#1121) ([fa9dca7](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/fa9dca7)), closes [#1121](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1121) [#1120](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1120)





## <small>3.0.1 (2022-12-07)</small>

* chore(deps): update loopback and sourceloop packages (#1101) ([fc6b432](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/fc6b432)), closes [#1101](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1101) [#1100](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1100)





## 3.0.0 (2022-11-25)

* chore(deps): loopback version update in services and packages (#1086) ([478668a](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/478668a)), closes [#1086](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1086)
* feat(authentication-service): add asymmetric login in authentication service (#1011) ([92c21fb](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/92c21fb)), closes [#1011](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1011) [#1007](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1007)
* feat(cli): add a prompt to update CLI version (#1068) ([e624582](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/e624582)), closes [#1068](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1068)
* feat(cli): add basic tests (#848) ([d6908ad](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d6908ad)), closes [#848](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/848) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)
* refactor(chore): fix sonar code smells (#1063) ([b4dee2c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b4dee2c)), closes [#1063](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1063) [#1052](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1052)


### BREAKING CHANGE

* moved prompts to commands
* moved prompts to commands
* moved prompts to commands
* moved prompts to commands
* moved prompts to commands
* moved prompts to commands
* moved prompts to commands
* moved prompts to commands




## <small>2.4.5 (2022-10-17)</small>

* chore(deps): updating sourceloop dependencies for cli (#1055) ([d063db2](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d063db2)), closes [#1055](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1055) [#1054](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1054)





## <small>2.4.4 (2022-10-13)</small>

* fix(cli): fixing migration for microservices (#1048) ([a138860](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/a138860)), closes [#1048](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1048) [#1047](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1047) [#1047](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1047)





## <small>2.4.3 (2022-10-10)</small>

* fix(cli): DB pooling and obf fix in cli (#1025) ([37f1020](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/37f1020)), closes [#1025](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1025)
* fix(cli): fix the migration copy issue from base (#1044) ([bd9a49e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/bd9a49e)), closes [#1044](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1044) [#1041](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1041)





## <small>2.4.2 (2022-09-23)</small>

* fix(cli): Include the update of loopback packages via sourceloop cli (#1024) ([c3978bb](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c3978bb)), closes [#1024](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1024) [#1023](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1023) [#1023](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1023)





## <small>2.4.1 (2022-09-02)</small>

* chore(deps): fixing typescript version for cli (#1005) ([9e561f2](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/9e561f2)), closes [#1005](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1005) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## 2.4.0 (2022-09-02)

* feat(deps): updated for minor update in loopback4 (#1003) ([b04ebad](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b04ebad)), closes [#1003](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1003) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)





## <small>2.3.3 (2022-08-30)</small>

* chore(deps): ignore angular libraries for release (#998) ([f2a8e8c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/f2a8e8c)), closes [#998](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/998) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## <small>2.3.2 (2022-08-26)</small>

* build(packages): versions update in packages (#979) ([149edf7](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/149edf7)), closes [#979](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/979) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)





## <small>2.3.1 (2022-07-30)</small>

* fix(cli):fixed czconfig file using fs (#927) ([7d2fc5c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/7d2fc5c)), closes [#927](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/927) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)





## 2.3.0 (2022-07-27)

* feat(cli): add backstage integration flag for scaffold (#924) ([b2ae1a0](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b2ae1a0)), closes [#924](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/924) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)
* fix(cli): add datasource to test helper (#917) ([fe0f7e6](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/fe0f7e6)), closes [#917](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/917) [#789](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/789) [#789](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/789) [#789](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/789)
* fix(cli): cli changes for microservice and facade (#918) ([f79f0d4](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/f79f0d4)), closes [#918](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/918) [#914](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/914) [#914](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/914)
* chore(core): update license, add copywrite to all ts files (#794) ([8753452](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/8753452)), closes [#794](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/794) [#754](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/754)





## <small>2.2.1 (2022-07-11)</small>

* fix(cli): update versions in template Dependencies (#894) ([898b899](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/898b899)), closes [#894](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/894)





## 2.2.0 (2022-07-06)

* chore: publish release ([3523386](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/3523386))
* feat(cli): add new update command to cli (#835) ([46aaecd](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/46aaecd)), closes [#835](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/835) [#528](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/528) [#528](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/528) [#528](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/528) [#528](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/528) [#528](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/528) [#528](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/528) [#528](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/528)
* feat(cli): add user-tenant in cli options (#875) ([9ab7487](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/9ab7487)), closes [#875](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/875) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## 2.1.0 (2022-07-06)

* feat(cli): add new update command to cli (#835) ([46aaecd](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/46aaecd)), closes [#835](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/835) [#528](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/528) [#528](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/528) [#528](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/528) [#528](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/528) [#528](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/528) [#528](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/528) [#528](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/528)
* feat(cli): add user-tenant in cli options (#875) ([9ab7487](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/9ab7487)), closes [#875](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/875) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## <small>2.0.4 (2022-06-30)</small>

* chore(deps): update lb4 dependencies (#844) ([535ba19](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/535ba19)), closes [#844](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/844)





## <small>2.0.3 (2022-06-24)</small>

* fix(cli): add redis to facade (#836) ([9b1e221](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/9b1e221)), closes [#836](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/836) [#792](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/792)





## <small>2.0.2 (2022-05-30)</small>

* chore(deps): update loopback4-authorization in all services (#813) ([44d8e67](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/44d8e67)), closes [#813](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/813) [#754](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/754)
* fix(cli): add flag for issue prefix option (#812) ([27066e4](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/27066e4)), closes [#812](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/812) [#811](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/811)





## <small>2.0.1 (2022-05-27)</small>

* chore(deps): changes for release (#809) ([e1a3490](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/e1a3490)), closes [#809](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/809) [#808](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/808)





## 2.0.0 (2022-05-27)

* chore(deps): update all lb4 dependencies (#805) ([572f7ae](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/572f7ae)), closes [#805](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/805) [#754](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/754) [#754](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/754)
* fix(cli): fix facade option, docker build script, dotenv in deps (#802) ([e9361df](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/e9361df)), closes [#802](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/802) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)


### BREAKING CHANGE

* 




## <small>1.2.6 (2022-05-26)</small>

* fix(cli): add commit config to cli (#795) ([1fe0e16](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/1fe0e16)), closes [#795](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/795) [#790](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/790) [#790](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/790)





## <small>1.2.5 (2022-05-17)</small>

* fix(cli): include migrations option in microservice command (#787) ([af1f892](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/af1f892)), closes [#787](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/787) [#786](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/786)





## <small>1.2.4 (2022-05-12)</small>

* fix(cli): rectify the variable name (#779) ([0fccf34](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0fccf34)), closes [#779](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/779) [#626](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/626)
* docs(cli): description change (#777) ([c2b87de](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c2b87de)), closes [#777](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/777) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)





## <small>1.2.3 (2022-05-11)</small>

* fix(cli):set datasource name based on base service (#770) ([5865158](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5865158)), closes [#770](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/770)





## <small>1.2.2 (2022-05-09)</small>

* solve the version upgrade issues in cli (#769) ([619582a](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/619582a)), closes [#769](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/769)
* chore(deps): package lock update after sourceloop core release ([897af0a](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/897af0a)), closes [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)





## <small>1.2.1 (2022-04-20)</small>

* chore(deps): bump moment from 2.29.1 to 2.29.2 in /packages/cli (#667) ([12bb9d9](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/12bb9d9)), closes [#667](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/667)
* chore(deps): bump simple-git from 3.3.0 to 3.5.0 in /packages/cli (#673) ([468afa9](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/468afa9)), closes [#673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/673)
* chore(deps): update all deps to latest version and solve security vulnerabilities (#689) ([30ee331](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/30ee331)), closes [#689](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/689)
* fix(cli): fix options bug, add dev script (#637) ([fb1ef09](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/fb1ef09)), closes [#637](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/637) [#563](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/563)





## 1.2.0 (2022-03-30)

* fix(cli): fix issues in docker file, sonar (#624) ([7255501](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/7255501)), closes [#624](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/624) [#561](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/561) [#564](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/564)
* feat(cli): refactored the code, add support for ds, facade and migration (#601) ([4196508](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/4196508)), closes [#601](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/601) [#527](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/527) [#562](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/562) [#525](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/525) [#526](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/526) [#527](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/527) [#562](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/562) [#525](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/525) [#526](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/526)





## <small>1.1.3 (2022-03-06)</small>

* fix(chore): update package dependencies to latest version (#577) ([bb04c18](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/bb04c18)), closes [#577](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/577)
* fix(cli): minor changes (#542) ([966ca6e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/966ca6e)), closes [#542](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/542)





## <small>1.1.2 (2022-03-01)</small>

* fix(cli): sonar fix (#535) ([3d2dd89](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/3d2dd89)), closes [#535](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/535)
* fix(openapi): fixes in openapi (#524) ([f8ed140](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/f8ed140)), closes [#524](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/524)
* style(cli): sonar-fix (#522) ([15d3fda](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/15d3fda)), closes [#522](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/522)





## <small>1.1.1 (2022-02-15)</small>

* fix logs in cli (#523) ([f1df245](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/f1df245)), closes [#523](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/523)





## 1.1.0 (2022-02-13)

* fix(cli): change package lock ([d8cbf3e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d8cbf3e)), closes [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)
* fix(cli): fix logs in cli (#515) ([0aac3bb](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0aac3bb)), closes [#515](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/515)
* fix(cli): make cli publishable ([a4568d2](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/a4568d2)), closes [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)
* fix(cli): minor changes for release trigger ([ea61929](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/ea61929)), closes [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)
* feat(cli): sourceloop-cli command update (#475) ([0e535b1](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0e535b1)), closes [#475](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/475)
* feat(cli): sourceloop-cli update (#478) ([99077b7](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/99077b7)), closes [#478](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/478)
* feat(clisupport): Support for Sourceloop Microservices in sourceloop/cli (#488) ([d46f755](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d46f755)), closes [#488](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/488)
* feat(microservice): add cli microservice (#446) ([1439611](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/1439611)), closes [#446](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/446)
