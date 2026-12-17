<p align="center">
  <a href="https://sourcefuse.github.io/arc-docs/arc-api-docs" target="blank"><img src="https://github.com/sourcefuse/loopback4-microservice-catalog/blob/master/docs/assets/logo-dark-bg.png?raw=true" width="180" alt="ARC Logo" /></a>
</p>

<p align="center">
  ARC by SourceFuse is an open-source Rapid Application Development framework for developing cloud-native enterprise applications, utilizing prebuilt microservices and standardized architectures for deployment on private and public clouds.
</p>

<p align="center">
<a href="https://sonarcloud.io/summary/new_code?id=sourcefuse_loopback4-microservice-catalog" target="_blank">
<img alt="Sonar Quality Gate" src="https://img.shields.io/sonar/quality_gate/sourcefuse_loopback4-microservice-catalog?server=https%3A%2F%2Fsonarcloud.io&style=for-the-badge">
</a>
<a href="./LICENSE">
<img src="https://img.shields.io/github/license/sourcefuse/loopback4-microservice-catalog?style=for-the-badge" alt="License" />
</a>
<a href="https://github.com/sourcefuse/loopback4-microservice-catalog/graphs/contributors" target="_blank">
  <img alt="GitHub contributors" src="https://img.shields.io/github/contributors/sourcefuse/loopback4-microservice-catalog?style=for-the-badge">
</a>
<a href="https://www.npmjs.com/~sourceloop" target="_blank">
  <img alt="sourceloop core downloads" src="https://img.shields.io/npm/dm/@sourceloop/core?style=for-the-badge">
</a>
<a href="https://loopback.io/" target="_blank">
  <img alt="Pb Loopback" src="https://img.shields.io/badge/Powered%20by-Loopback 4-brightgreen?style=for-the-badge" />
</a>
<a href="https://nestjs.com/" target="_blank">
  <img alt="Pb Loopback" src="https://img.shields.io/badge/Compatible%20With-NestJS-brightgreen?style=for-the-badge" />
</a>
<a href="https://kiro.dev/" target="_blank">
<img alt="Static Badge" src="https://img.shields.io/badge/Enabled-kiro_power-brightgreen?style=for-the-badge">
</a>

</p>

## IMPORTANT NOTE

From v5 onwards our cli now supports workspaces, transfering the responsibility of managing dependencies from lerna to npm. We will be providing support for our older version v4 till 30th June 2024. For more details on how to migrate from older versions of lerna to latest lerna v7 [click here](https://lerna.js.org/docs/legacy-package-management).

# ARC API

ARC API (aka Sourceloop), is a collection of pre-built microservices designed to accelerate the development timeline for enterprise projects. These services address common challenges encountered by large enterprises during the development of cloud-native platforms for digital transformation initiatives or new product creation.Implemented as [LoopBack Extensions](https://loopback.io/doc/en/lb4/Extending-LoopBack-4.html), ARC API services can be seamlessly integrated into existing LoopBack or NestJS applications or generated as standalone services using the LoopBack Command-line interface.

> Watch our [introduction video](https://youtu.be/7_mReOx8RT0) to know more about ARC API.

## Getting Started

The easiest way to get started with ARC API is to use its command line interface which can be installed using `npm install -g @sourceloop/cli`. The cli provides quick ways to scaffold a monorepo project, add microservices provided by sourceloop to your projects and many other useful stuff.

> Checkout this step by step tutorial [here](packages/cli/tutorial.md).

## LoopBack 8 overrides

ARC API runs on LoopBack 8, but some packages it uses, `loopback4-soft-delete` 13, `@loopback/sequelize` and `@sourceloop/audit-log` 11, still declare LoopBack 7 peers. Without overrides npm stops with `ERESOLVE` or installs a second copy of the LoopBack packages. Add these overrides to the root `package.json` of your application (a monorepo scaffolded with `sl scaffold` already has the LoopBack ones):

```json
"overrides": {
  "@loopback/core@>=7 <9": "^8.0.1",
  "@loopback/repository@>=8 <10": "^9.0.1",
  "@loopback/rest@>=15 <17": "^16.0.1",
  "@loopback/boot@>=8 <10": "^9.0.1",
  "@loopback/context@>=8 <10": "^9.0.1",
  "@sourceloop/audit-log": {"@sourceloop/core": "^22.0.0"},
  "@sourceloop/vault": {"@sourceloop/core": "^22.0.0"}
}
```

The last two are needed only if you use `@sourceloop/audit-log` 11 or `@sourceloop/vault` 10, until those packages move to `@sourceloop/core` 22; without them each one gets its own older copy of `@sourceloop/core` and LoopBack 7. The `@sourceloop/vault` line is untested: vault 10 is built against `@sourceloop/core` 20 and is not part of this repository, so check your vault flows before relying on it.

A monorepo needs npm 11 or later. npm 10, which ships with Node.js 22, ignores the root `overrides` inside a workspace when a `package-lock.json` already exists, so adding a service or a LoopBack package fails with `ERESOLVE`. A monorepo scaffolded with `sl scaffold` declares this in `devEngines`, so npm 10 stops with `EBADDEVENGINES` instead. On Node.js 22, run `npm install -g npm@11` first, also in Docker images and CI jobs that use Node.js 22. Node.js 24 and 26 ship with npm 11.

## Pre-built Micro-services

There are currently 14 Microservices provided and actively maintained:

1. [Authentication Service](services/authentication-service)
2. [Audit Service](services/audit-service)
3. [OIDC Service](services/oidc-service)
4. [In-Mail Service](services/in-mail-service)
5. [Notification Service](services/notification-service)
6. [Scheduler Service](services/scheduler-service)
7. [Video Conferencing Service](services/video-conferencing-service)
8. [BPMN Service](services/bpmn-service)
9. [Chat Service](services/chat-service)
10. [Feature Toggle Service](services/feature-toggle-service)
11. [User Service](services/user-tenant-service)
12. [Payment Service](services/payment-service)
13. [Survey Service](services/survey-service)
14. [Search Service](services/search-service)

## Other Extensions

ARC API utilizes many LoopBack extensions in the micro-services provided, which are actively maintained by the ARC team.

<table>
  <tr>
    <th>Package Name</th>
    <th>Repo</th>
    <th>NPM</th>
  </tr>
  <tr>
    <td>loopback4-authentication</td>
    <td><a href="https://github.com/sourcefuse/loopback4-authentication">GitHub</a></td>
    <td><a href="https://npmjs.com/package/loopback4-authentication">NPM</a></td>
  </tr>
  <tr>
    <td>loopback4-authorization</td>
    <td><a href="https://github.com/sourcefuse/loopback4-authorization">GitHub</a></td>
    <td><a href="https://npmjs.com/package/loopback4-authorization">NPM</a></td>
  </tr>
  <tr>
    <td>loopback4-ratelimiter</td>
    <td><a href="https://github.com/sourcefuse/loopback4-ratelimiter">GitHub</a></td>
    <td><a href="https://npmjs.com/package/loopback4-ratelimiter">NPM</a></td>
  </tr>
  <tr>
    <td>loopback4-s3</td>
    <td><a href="https://github.com/sourcefuse/loopback4-s3">GitHub</a></td>
    <td><a href="https://npmjs.com/package/loopback4-s3">NPM</a></td>
  </tr>
  <tr>
    <td>loopback4-soft-delete</td>
    <td><a href="https://github.com/sourcefuse/loopback4-soft-delete">GitHub</a></td>
    <td><a href="https://npmjs.com/package/loopback4-soft-delete">NPM</a></td>
  </tr>
  <tr>
    <td>loopback4-kafka-client</td>
    <td><a href="https://github.com/sourcefuse/loopback4-kafka-client">GitHub</a></td>
    <td><a href="https://npmjs.com/package/loopback4-kafka-client">NPM</a></td>
  </tr>
  <tr>
    <td>loopback4-helmet</td>
    <td><a href="https://github.com/sourcefuse/loopback4-helmet">GitHub</a></td>
    <td><a href="https://npmjs.com/package/loopback4-helmet">NPM</a></td>
  </tr>
  <tr>
    <td>loopback4-notifications</td>
    <td><a href="https://github.com/sourcefuse/loopback4-notifications">GitHub</a></td>
    <td><a href="https://npmjs.com/package/loopback4-notifications">NPM</a></td>
  </tr>
  <tr>
  <tr>
    <td>loopback4-mcp</td>
    <td><a href="https://github.com/sourcefuse/loopback4-mcp">GitHub</a></td>
    <td><a href="https://www.npmjs.com/package/loopback4-mcp">NPM</a></td>
  </tr>
  <tr>
    <td>loopback4-message-bus-connector</td>
    <td><a href="https://github.com/sourcefuse/loopback4-message-bus-connector">GitHub</a></td>
    <td><a href="https://www.npmjs.com/package/loopback4-message-bus-connector">NPM</a></td>
  </tr>
  <tr>
    <td>loopback4-nats-connector</td>
    <td><a href="https://github.com/sourcefuse/loopback4-nats-connector">GitHub</a></td>
    <td><a href="https://www.npmjs.com/package/loopback4-nats-connector">NPM</a></td>
  </tr>
  <tr>
    <td>lb4-llm-chat-component</td>
    <td><a href="https://github.com/sourcefuse/loopback4-llm-chat-extension">GitHub</a></td>
    <td><a href="https://www.npmjs.com/package/lb4-llm-chat-component">NPM</a></td>
  </tr>
  <tr>
    <td>loopback4-billing</td>
    <td><a href="https://github.com/sourcefuse/loopback4-billing">GitHub</a></td>
    <td><a href="https://www.npmjs.com/package/loopback4-billing">NPM</a></td>
  </tr>
  <tr>
    <td>@sourceloop/audit-log</td>
    <td><a href="https://github.com/sourcefuse/loopback4-audit-log">GitHub</a></td>
    <td><a href="https://npmjs.com/package/@sourceloop/audit-log">NPM</a></td>
  </tr>
  <tr>
    <td>@sourceloop/vault</td>
    <td><a href="https://github.com/sourcefuse/loopback4-vault">GitHub</a></td>
    <td><a href="https://npmjs.com/package/@sourceloop/vault">NPM</a></td>
  </tr>
  <tr>
    <td>@sourceloop/benchmarking</td>
    <td><a href="packages/benchmarking">GitHub</a></td>
    <td><a href="https://npmjs.com/package/@sourceloop/benchmarking">NPM</a></td>
  </tr>
  <tr>
    <td>@sourceloop/load-testing</td>
    <td><a href="packages/load-testing">GitHub</a></td>
    <td><a href="https://npmjs.com/package/@sourceloop/load-testing">NPM</a></td>
  </tr>
   <tr>
    <td>@loopback/sequelize</td>
    <td><a href="https://github.com/loopbackio/loopback-next/tree/master/extensions/sequelize">GitHub</a></td>
    <td><a href="https://npmjs.com/package/@loopback/sequelize">NPM</a></td>
  </tr>
</table>

## ARC by SourceLoop – Kiro Powers

ARC now provides official Kiro Powers to enhance developer productivity when working with ARC microservices inside the Kiro IDE.

Kiro Powers provide contextual intelligence, best practices, and CLI automation tailored specifically for ARC (SourceLoop) services and LoopBack 4-based microservice architectures.

For more details, please refer to the [Kiro Powers documentation](./powers/README.md).

## Example Implementations

The [sandbox](./sandbox/) folder contains example applications and docker files that can be run independently to see the services in action. You can use [Docker Compose](https://docs.docker.com/compose/) to run the sandbox applications.

## Issues

If you've noticed a bug or have a question or have a feature request, [search the issue tracker](https://github.com/sourcefuse/loopback4-microservice-catalog/issues) to see if someone else in the community has already created a ticket. If not, go ahead and [make one](https://github.com/sourcefuse/loopback4-microservice-catalog/issues/new/choose)! All feature requests are welcome. Implementation time may vary. Feel free to contribute the same, if you can. If you think this project is useful, please star it. Appreciation really helps in keeping this open source project alive.

## Consulting

Let's talk about accelerating your next project with ARC API:

https://www.sourcefuse.com/lets-talk/

## Team

### Project Architect

|            Samarpan Bhattacharya             |
| :------------------------------------------: |
| [![samarpanb]](https://github.com/samarpanB) |

### Technical Steering Committee

|            Samarpan Bhattacharya             |                                                 Abir Ganguly                                                  |
| :------------------------------------------: | :-----------------------------------------------------------------------------------------------------------: |
| [![samarpanb]](https://github.com/samarpanB) | [<img src="https://github.com/a-ganguly.png?size=60" width="60" height="60" />](https://github.com/a-ganguly) |

### Lead Maintainer

|                   Yesha Mavani                   |
| :----------------------------------------------: |
| [![yeshamavani]](https://github.com/yeshamavani) |

### Maintainers

|                                                     Akshat Dubey                                                      |                        Vaibhav Bhalla                        |                     Piyush Singh Gaur                      |                   Sunny Tyagi                    |
| :-------------------------------------------------------------------------------------------------------------------: | :----------------------------------------------------------: | :--------------------------------------------------------: | :----------------------------------------------: |
| [<img src="https://github.com/akshatdubeysf.png?size=60" width="60" height="60" />](https://github.com/akshatdubeysf) | [![vaibhavbhalla2505]](https://github.com/vaibhavbhalla2505) | [![piyushsinghgaur1]](https://github.com/piyushsinghgaur1) | [![tyagi-sunny]](https://github.com/Tyagi-Sunny) |

### Contributors

- [@shubhamp-sf](https://github.com/shubhamp-sf) (Shubham Prajapat)
- [@barleendhaliwal](https://github.com/barleendhaliwal) (Barleen Dhaliwal)
- [@AnkurBansalSF](https://github.com/AnkurBansalSF) (Ankur Bansal)
- [@Surbhi-sharma1](https://github.com/Surbhi-sharma1) (Surbhi Sharma)
- [@antriksha102](https://github.com/antriksha102) (Antriksha Somani)
- [@arpit1503khanna](https://github.com/arpit1503khanna) (Arpit Khanna)
- [@subhamjagurisf](https://github.com/subhamjagurisf) (Subham Jaguri)
- [@rohit-sourcefuse](https://github.com/rohit-sourcefuse) (Rohit Wadhwa)

See [all contributors](https://github.com/sourcefuse/loopback4-microservice-catalog/graphs/contributors).

## Reference Links

- https://www.sourcefuse.com/arc-by-sourcefuse/

- https://loopback.io/doc/en/lb4/
- https://loopback.io/doc/en/lb4/Extending-LoopBack-4.html
- https://fourtheorem.com/monorepo/
- https://semaphoreci.com/blog/release-management-microservices

## License

Distributed under the MIT License. See [LICENSE](LICENSE) for more information.

[samarpanb]: https://github.com/samarpanB.png?size=60
[yeshamavani]: https://github.com/yeshamavani.png?size=60
[vaibhavbhalla2505]: https://github.com/vaibhavbhalla2505.png?size=60
[piyushsinghgaur1]: https://github.com/piyushsinghgaur1.png?size=60
[tyagi-sunny]: https://github.com/Tyagi-Sunny.png?size=60
