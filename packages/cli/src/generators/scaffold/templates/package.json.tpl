{
  "name": "<%= name %>",
  "description": "This is the root package and will never be served via a web server",
  "private": true,
  "scripts": {
    "prepare": "husky install",
    "commit":"cz",
    "test": "lerna run test",
     "migrate": "npm run db:migrate --workspaces --if-present",
     "build": "npm run build --workspaces --if-present",
     "github:coverage": "lerna run coverage --concurrency=2",
    "coverage:combined": "node coverage.js && nyc report --reporter html",
    "docker:build:deps": "DOCKER_BUILDKIT=1 sudo docker build -f Dockerfile.deps -t <%= name %>-deps:local ."
  },
  "devDependencies": {
    "@commitlint/cli": "^16.1.0",
    "@commitlint/config-conventional": "^16.0.0",
    "@commitlint/config-lerna-scopes": "^16.0.0",
    "commitizen": "^4.2.4",
    "cz-conventional-changelog": "^3.3.0",
    "cz-customizable": "^6.3.0",
    "husky": "^7.0.4",
    "lerna": "^9.0.7",
    "nyc": "^15.1.0",
    "run-s": "^0.0.0",
    "typescript": "npm:@typescript/typescript6@~6.0.2"
  },
  "devEngines": {
    "packageManager": {
      "name": "npm",
      "version": ">=11",
      "onFail": "error"
    }
  },
  "workspaces":["packages/*", "services/*", "facades/*"],
  "overrides":{
    "@commitlint/config-lerna-scopes":{
      "lerna":"^9.0.7"
    },
    "@loopback/core@>=7 <9": "^8.0.1",
    "@loopback/repository@>=8 <10": "^9.0.1",
    "@loopback/rest@>=15 <17": "^16.0.1",
    "@loopback/boot@>=8 <10": "^9.0.1",
    "@loopback/context@>=8 <10": "^9.0.1"
  },
  "config": {
    "commitizen": {
      "path": "./node_modules/cz-customizable"
    }
  },
  "nft": {
    "copyDirs": [
      "node_modules/swagger-ui-dist",
      "node_modules/swagger-stats-sf/ux",
      "node_modules/@loopback/rest-explorer/templates"
    ],
    "traceGlobs": [
      {
        "packages": "@sourceloop/*",
        "files": "dist/**/*.controller.js"
      }
    ]
  }
}
