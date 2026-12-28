# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## <small>0.14.3 (2026-12-22)</small>

* fix(deps): key minimatch overrides to vulnerable versions and bump fast-xml-parser (#2669) ([4a7e8c4](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/4a7e8c4)), closes [#2669](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2669) [#2668](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2668)
* fix(deps): resolve npm audit failures from new tar, glob and unzipper advisories (#2674) ([759848f](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/759848f)), closes [#2674](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2674) [#2673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2673) [#2673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2673) [#2673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2673)
* fix(deps): resolve trivy and npm audit failures from new cves (#2665) ([2f67405](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/2f67405)), closes [#2665](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2665) [#2664](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2664) [#2664](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2664)





## <small>0.14.2 (2026-11-19)</small>

* fix(deps): bump basic-ftp and hono to patched versions (#2653) ([1ce4343](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/1ce4343)), closes [#2653](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2653) [#2652](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2652)
* fix(deps): bump node to 24.22.3 for november 2026 security release (#2657) ([532da2b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/532da2b)), closes [#2657](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2657)
* fix(deps): bump node-forge and joi to clear trivy findings (#2635) ([947107b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/947107b)), closes [#2635](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2635) [#2634](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2634)
* fix(deps): bump node-forge to 1.4.3 for CVE-2026-125335 (#2649) ([bdf3790](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/bdf3790)), closes [#2649](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2649) [#2646](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2646)
* fix(deps): clear high- and medium-severity dependabot, trivy and vantage findings (#2639) ([c92481c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c92481c)), closes [#2639](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2639)
* fix(deps): clear open dependabot alerts that have a patched version (#2643) ([2f8ba16](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/2f8ba16)), closes [#2643](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2643)





## <small>0.14.1 (2026-10-30)</small>

* chore(deps): bump node to 24 in sandboxes and raise cli engines to >=22 (#2626) ([0e73bdc](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0e73bdc)), closes [#2626](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2626)
* fix(deps): resolve high/critical trivy vulnerabilities (#2629) ([2e43b15](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/2e43b15)), closes [#2629](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2629) [#2628](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2628)
* fix(deps): resolve trivy handlebars and msgpack5 vulnerabilities (#2622) ([75fa209](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/75fa209)), closes [#2622](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2622) [#2621](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2621)





## 0.14.0 (2026-10-08)

* fix(deps): force simple-git ^4.0.2 to clear critical audit CVEs (#2617) ([1659161](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/1659161)), closes [#2617](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2617)
* fix(deps): resolve trivy high-severity vulnerabilities (#2616) ([8f9b03e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/8f9b03e)), closes [#2616](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2616)
* fix(sandbox): resolve trivy vulnerability findings in sandbox services (#2615) ([c262018](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c262018)), closes [#2615](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2615)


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




## <small>0.13.1 (2026-09-10)</small>

* refactor(all-services): resolve SonarCloud overall-code backlog (#2607) ([85463f5](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/85463f5)), closes [#2607](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2607) [#2607](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2607)
* refactor(all-services): resolve sonarcloud reliability and security issues (#2604) ([c3a9ed1](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c3a9ed1)), closes [#2604](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2604) [#2603](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2603) [#2603](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2603)





## 0.13.0 (2026-08-16)

* fix(cli): pin trivy-action to commit sha in scaffold template (#2598) ([f1b989a](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/f1b989a)), closes [#2598](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2598) [#2597](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2597)
* feat(cache): add sequelize support (#2554) ([d724198](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d724198)), closes [#2554](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2554) [#2552](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2552) [#2552](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2552) [#2552](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2552)





## 0.12.0 (2026-06-19)

* refactor(chore): fix sonar issue (#2512) ([0a9c337](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0a9c337)), closes [#2512](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2512) [#2511](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2511)
* refactor(deps): update catalog extension to latest version (#2565) ([d2c2fd8](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d2c2fd8)), closes [#2565](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2565) [#2564](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2564)
* chore(deps): upgrade catalog dependencies to latest versions (#2521) ([f5ecddf](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/f5ecddf)), closes [#2521](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2521) [#2510](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2510) [#2510](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2510) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00) [#2510](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2510) [#2510](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2510)
* Race condition (TOCTOU) issue fix (#2522) ([cedd708](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/cedd708)), closes [#2522](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2522) [#2504](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2504) [#2504](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2504) [#2504](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2504) [#2504](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2504) [#2504](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2504)
* fix(authentication-service): make authorization code one-time-use (#2497) ([b75ea4f](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b75ea4f)), closes [#2497](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2497) [#2495](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2495) [#2495](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2495) [#2495](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2495) [#2495](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2495)


### BREAKING CHANGE

* yes
* yes
* YES




## <small>0.11.6 (2026-03-09)</small>

* fix(cli): fix the vulnerabilities in cli (#2443) ([b2b7351](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b2b7351)), closes [#2443](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2443) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## <small>0.11.5 (2026-02-20)</small>

* fix(cache): fix catch statment in redis response (#2432) ([1fdaa13](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/1fdaa13)), closes [#2432](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2432) [#2429](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2429) [#2429](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2429)
* fix(chore): fix trivy vulnerability (#2431) ([84526a6](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/84526a6)), closes [#2431](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2431) [#2430](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2430)





## <small>0.11.4 (2026-02-17)</small>

* fix(chore): fix trivy vulnerability (#2424) ([d0e5065](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/d0e5065)), closes [#2424](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2424)





## <small>0.11.3 (2026-01-28)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.11.2 (2026-01-02)</small>

* chore(deps): fix vulnerability (#2391) ([b82fef5](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b82fef5)), closes [#2391](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2391) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## <small>0.11.1 (2025-12-23)</small>

* fix(cli): vulnerability fix for all services (#2383) ([6e025fd](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/6e025fd)), closes [#2383](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2383) [#2382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2382) [#2382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2382) [#2382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2382) [#2382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2382) [#2382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2382) [#2382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2382) [#2382](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2382)





## 0.11.0 (2025-11-26)

* feat(chore): loopback packages upgrade (#2346) ([4a487f8](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/4a487f8)), closes [#2346](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2346) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323)


### BREAKING CHANGE

* YES




## <small>0.10.1 (2025-09-12)</small>

* refactor(chore): version upgrade (#2342) ([00101e3](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/00101e3)), closes [#2342](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2342) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323)





## 0.10.0 (2025-09-12)

* refactor(chore): loopback packages version upgrade (#2328) ([a728c9b](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/a728c9b)), closes [#2328](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2328) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323)
* refactor(chore): version upgrade (#2336) ([cb1dba8](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/cb1dba8)), closes [#2336](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2336) [#2323](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2323)


### BREAKING CHANGE

* YES
* YES
* YES
* YES




## <small>0.9.5 (2025-09-11)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.9.4 (2025-09-08)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.9.3 (2025-08-25)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.9.2 (2025-08-06)</small>

* fix(search-service): fix controller code (#2309) ([89804f8](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/89804f8)), closes [#2309](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2309) [#2308](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2308) [#2308](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2308) [#2308](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2308) [#2308](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2308)





## <small>0.9.1 (2025-07-23)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## 0.9.0 (2025-07-14)

* feat(ci-cd): add trivy scan (#2293) ([5edc0f0](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5edc0f0)), closes [#2293](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2293) [#2292](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2292)





## <small>0.8.2 (2025-07-04)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.8.1 (2025-07-03)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## 0.8.0 (2025-06-11)

* refactor(chore): standardize node version to >=20 (#2263) ([0c9e42e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/0c9e42e)), closes [#2263](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2263) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260) [#2260](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2260)


### BREAKING CHANGE

* node version 18 is no longer supported
* node version 18 is no longer supported
* node version 18 is no longer supported
* node version 18 is no longer supported
* node vesion 18 is no longer supported




## <small>0.7.9 (2025-01-07)</small>

* chore(deps): version update (#2227) ([6d6b00e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/6d6b00e)), closes [#2227](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2227)





## <small>0.7.8 (2024-12-20)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.7.7 (2024-12-05)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.7.6 (2024-11-22)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.7.5 (2024-10-22)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.7.4 (2024-10-16)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.7.3 (2024-09-30)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.7.2 (2024-09-30)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.7.1 (2024-09-26)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## 0.7.0 (2024-08-05)

* chore(all-services): ping api in sandbox examples (#2134) ([b69cda1](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b69cda1)), closes [#2134](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2134) [#2133](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2133) [#2133](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2133)
* chore(sandbox): fix the docker compose for sandbox (#2132) ([13a4945](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/13a4945)), closes [#2132](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2132) [#1962](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1962) [#1962](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1962) [#1962](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1962) [#1962](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1962) [#1962](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1962)





## <small>0.6.11 (2024-06-11)</small>

* chore(deps):  version update in sandbox (#2109) ([615d7f5](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/615d7f5)), closes [#2109](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2109) [#2104](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2104) [#2104](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2104)
* chore(deps): version bump commit (#2111) ([c87bc75](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c87bc75)), closes [#2111](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2111) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## <small>0.6.10 (2024-05-07)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.6.9 (2024-04-05)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.6.8 (2024-03-26)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.6.7 (2024-03-20)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.6.6 (2024-03-12)</small>

* fix(all-services): fix sonar issues in all services (#2018) ([33dfa77](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/33dfa77)), closes [#2018](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2018) [#2013](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/2013)





## <small>0.6.5 (2024-02-05)</small>

* chore(deps): update versions in sandbox and fix vulnerabilities  (#1941) ([5e37add](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5e37add)), closes [#1941](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1941) [#1934](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1934)





## <small>0.6.4 (2024-02-02)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.6.3 (2024-01-19)</small>

* fix(video-conferencing-service): fixed archiving issue while creating session (#1892) ([03624a8](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/03624a8)), closes [#1892](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1892) [#1822](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1822) [#1822](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1822) [#1822](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1822)





## <small>0.6.2 (2024-01-09)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.6.1 (2024-01-03)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## 0.6.0 (2024-01-03)

* feat(notification-service): Implementation of notification grouping feature (#1829) ([6cd37dd](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/6cd37dd)), closes [#1829](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1829) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806) [#1806](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1806)


### BREAKING CHANGE

* Change
rebasing with master branch

MIGRATION CHANGE:
migration-20231128083406- rebasing with master branch
* rebasing with master
* rebasing with master




## <small>0.5.4 (2024-01-01)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.5.3 (2023-12-22)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.5.2 (2023-12-07)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.5.1 (2023-12-07)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## 0.5.0 (2023-11-09)

* feat(chore): migrate to use npm workspaces (#1684) ([72d8f6e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/72d8f6e)), closes [#1684](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1684) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673) [#1673](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1673)


### BREAKING CHANGE

* lerna bootstrap command will not be supported
* lerna bootstrap command will not be supported
* lerna bootstrap command will not be supported
* lerna bootstrap will not be supported
* lerna bootstrap will not be supported




## <small>0.4.20 (2023-10-05)</small>

* refactor(all-services): remove redundant `posttest` script (#1677) ([4b252cf](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/4b252cf)), closes [#1677](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1677) [#1657](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1657)





## <small>0.4.19 (2023-09-01)</small>

* refactor(all-services): fix sonar code smells (#1602) ([51f1cc3](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/51f1cc3)), closes [#1602](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1602)





## <small>0.4.18 (2023-08-10)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.4.17 (2023-07-28)</small>

* chore(deps-dev): bump semver from 5.7.1 to 5.7.2 in /sandbox/chat-notification-pubnub-example/servic ([73e5040](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/73e5040)), closes [#1573](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1573)
* chore(deps): bump protobufjs and google-gax in /sandbox/chat-notification-pubnub-example/services/no ([9230063](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/9230063)), closes [#1569](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1569)





## <small>0.4.16 (2023-07-21)</small>

* chore(deps-dev): bump word-wrap from 1.2.3 to 1.2.4 (#1558) ([5754937](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5754937)), closes [#1558](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1558)





## <small>0.4.15 (2023-07-18)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.4.14 (2023-07-11)</small>

* chore(deps): combine dependabot updates (#1530) ([b581c22](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/b581c22)), closes [#1530](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1530)
* chore(deps): package lock upgrade (#1519) ([5aaddbf](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5aaddbf)), closes [#1519](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1519)





## <small>0.4.13 (2023-06-19)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.4.12 (2023-06-10)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.4.11 (2023-06-08)</small>

* refactor(all-services): remove empty and unnecessary folder (#1423) ([15c8235](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/15c8235)), closes [#1423](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1423)





## <small>0.4.10 (2023-05-11)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.4.9 (2023-05-03)</small>

* chore(all-services): update license and copyright headers (#1405) ([7493640](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/7493640)), closes [#1405](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1405)





## <small>0.4.8 (2023-04-27)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.4.7 (2023-03-21)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.4.6 (2023-03-15)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.4.5 (2023-03-06)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.4.4 (2023-02-01)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.4.3 (2023-01-31)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.4.2 (2023-01-20)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.4.1 (2023-01-17)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## 0.4.0 (2023-01-12)

* refactor(chore): changes in the docker-compose (#1123) ([5704835](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5704835)), closes [#1123](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1123) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## <small>0.3.13 (2022-12-07)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.3.12 (2022-11-25)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.3.11 (2022-10-10)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.3.10 (2022-09-26)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.3.9 (2022-09-21)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.3.8 (2022-09-21)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.3.7 (2022-09-20)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.3.6 (2022-09-12)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.3.5 (2022-09-12)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.3.4 (2022-09-06)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.3.3 (2022-09-02)</small>

* chore(deps): fixing typescript version for cli (#1005) ([9e561f2](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/9e561f2)), closes [#1005](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/1005) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## <small>0.3.2 (2022-09-02)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.3.1 (2022-08-30)</small>

* chore(deps): ignore angular libraries for release (#998) ([f2a8e8c](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/f2a8e8c)), closes [#998](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/998) [#00](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/00)





## 0.3.0 (2022-08-26)

* build(packages): versions update in packages (#979) ([149edf7](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/149edf7)), closes [#979](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/979) [#0](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/0)
* build(sandbox): update versions in all examples (#996) ([ebafab0](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/ebafab0)), closes [#996](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/996)
* build(sandbox): upgrade sandbox examples versions (#929) ([2b56e9e](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/2b56e9e)), closes [#929](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/929)
* feat(sandbox): Example of sending push notification via socketio (#935) ([e08cb71](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/e08cb71)), closes [#935](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/935) [#934](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/934) [#934](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/934) [#9934](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/9934) [#934](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/934)





## <small>0.2.3 (2022-07-27)</small>

* chore(core): update license, add copywrite to all ts files (#794) ([8753452](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/8753452)), closes [#794](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/794) [#754](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/754)





## <small>0.2.2 (2022-07-11)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.2.1 (2022-06-30)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## 0.2.0 (2022-06-24)

* chore(deps): update deps in sandbox-examples (#832) ([5f38bac](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/5f38bac)), closes [#832](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/832) [#831](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/831)





## <small>0.1.14 (2022-05-30)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.1.13 (2022-05-27)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.1.12 (2022-05-27)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.1.11 (2022-05-27)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.1.10 (2022-05-26)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.1.9 (2022-05-17)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.1.8 (2022-05-11)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.1.7 (2022-05-10)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.1.6 (2022-05-09)</small>

* chore(deps): update deps for sandbox (#731) ([c4a5ee5](https://github.com/sourcefuse/loopback4-microservice-catalog/commit/c4a5ee5)), closes [#731](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/731)





## <small>0.1.5 (2022-04-20)</small>

* chore(deps): bump minimist (#631) ([ae26e58](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/ae26e58)), closes [#631](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/631)
* chore(deps): bump moment (#668) ([219c8a1](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/219c8a1)), closes [#668](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/668)





## <small>0.1.4 (2022-03-30)</small>

* chore(deps): bump node-forge (#619) ([8177644](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/8177644)), closes [#619](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/619)





## <small>0.1.3 (2022-03-13)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.1.2 (2022-03-06)</small>

**Note:** Version bump only for package @sourceloop/chat-notif-example_notif-service





## <small>0.1.1 (2022-03-01)</small>

* chore(deps): bump node-fetch (#498) ([68bd3b2](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/68bd3b2)), closes [#498](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/498)





## 0.1.0 (2022-02-13)

* fix(cli): minor changes for release trigger ([ea61929](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/ea61929)), closes [#0](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/0)
* fix(docs): add badge for node and npm version ([caaa1bd](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/caaa1bd))
* fix(version): microservice-catalog sandbox examples latest version (#452) ([6866f89](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/6866f89)), closes [#452](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/452)
* chore(deps): bump passport-oauth2 (#499) ([83f9291](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/83f9291)), closes [#499](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/499)
* chore(deps): bump validator (#500) ([57e0349](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/57e0349)), closes [#500](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/500)
* feat(sandbox): added UI to chat example (#420) ([1c16623](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/1c16623)), closes [#420](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/420) [#345](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/345) [#345](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/345) [#345](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/345) [#345](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/345) [#345](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/345) [#345](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/345) [#345](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/345) [#345](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/345) [#345](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/345)
* feat(sandbox): chat example, using chat and notification service (#365) ([e87892a](https://github-personal/sourcefuse/loopback4-microservice-catalog/commit/e87892a)), closes [#365](https://github-personal/sourcefuse/loopback4-microservice-catalog/issues/365)
