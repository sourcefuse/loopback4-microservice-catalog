// Copyright (c) 2026 Sourcefuse Technologies
//
// This software is released under the MIT License.
// https://opensource.org/licenses/MIT
import type {
  HttpFlowStep,
  LoopOptions,
  PlaywrightEngineScenarioTestFunction,
} from 'artillery';
import type {HeaderMap, Phase, Value} from './scenario/types';
import type {BrowserEngine} from './engine/artillery/browsers';
import type {
  ArtilleryConfig,
  ArtilleryRequestOptions,
  ArtilleryScenarioOptions,
} from './engine/artillery/types';
import type {Engine} from './engine/types';
import type {Reporter} from './report/types';
import type {Api} from './context/types';

/**
 * Latency and error limits for one endpoint. A missing field takes the value
 * from `thresholds.default`, then from the library default. So the order is
 * endpoint, then package, then library.
 *
 * The names have no unit. Each field says its unit first.
 */
export type Thresholds = {
  /**
   * Milliseconds. Fail when p95 is above this. The default is 500: the
   * target for user-blocking APIs. `P95_TARGETS` has the other targets. A
   * higher limit is a deviation: explain it in a comment, and let the review
   * approve it.
   */
  p95?: number;
  /**
   * Percent, from 0 to 100. Fail when more than this percent of the requests
   * get an error or a 4xx/5xx status.
   */
  errorRate?: number;
};

/**
 * Limits of one browser metric: a step, a Web Vital or the flow total. A
 * browser metric has no error rate: a step that throws fails its vuser, so
 * the vuser failure rate gates it.
 */
export type MetricThresholds = {
  /** Fail when p95 is above this. Milliseconds, or no unit for CLS. */
  p95?: number;
};

/** A Web Vital that the Playwright engine of Artillery measures. */
export type WebVital = 'FCP' | 'LCP' | 'CLS' | 'TTFB' | 'INP';

/**
 * Limits of the browser scenarios, in config.ts, `load.describe` and
 * `load.browser`. Layers merge by field: the scenario beats the inner
 * describe, which beats the outer one, which beats config.ts.
 */
export type BrowserLimitOptions = {
  /**
   * Limits for every step of the scenario. The library default is a p95 of
   * `UI_TARGETS.criticalAction`.
   */
  step?: MetricThresholds;
  /**
   * Limits for each Web Vital, by name. FCP, LCP, CLS and TTFB are on with
   * the limits of `WEB_VITALS_TARGETS`. INP is on only when a layer names
   * it, because it needs a click or a key press. `false` turns a Web Vital
   * off, for a flow that gives it no sample. The last layer that names a
   * Web Vital decides if it is on.
   */
  vitals?: Partial<Record<WebVital, MetricThresholds | false>>;
};

/** A page of the Playwright that Artillery brings. */
export type BrowserPage = Parameters<
  Exclude<PlaywrightEngineScenarioTestFunction, string>
>[0];

/** The options of one `step` of a browser flow. */
export type StepOptions = {
  /**
   * A CSS selector. The step ends at the first frame where this element is
   * visible, so the waits of an assertion in the action do not count. The
   * element must not be visible before the action. Without this option, the
   * step takes the time of the whole action, and the report marks it.
   */
  endWhenVisible?: string;
};

/** Times one part of a browser flow as `browser.step.<name>`. */
export type BrowserStep = (
  name: string,
  action: () => unknown,
  options?: StepOptions,
) => Promise<void>;

/** What a browser flow gets for each virtual user. */
export type BrowserFlowContext = {
  page: BrowserPage;
  step: BrowserStep;
  /**
   * What `before` set, as a fresh copy for each virtual user. Empty when
   * the scenario has no `before`.
   */
  vars: Vars;
};

/** The function that each virtual user of a browser scenario runs. */
export type BrowserFlow = (context: BrowserFlowContext) => Promise<void>;

/** The options of `load.browser`. */
export type BrowserOptions = BrowserLimitOptions &
  Pick<Hooks, 'before' | 'after'> &
  Pick<ScenarioOptions, 'covers'> & {
    /** The load. It replaces the `phases` of config.ts and of the describes. */
    phases?: Phase[];
    /** Limits for one step, by its name. They beat `step`, by field. */
    steps?: Record<string, MetricThresholds>;
    /**
     * Limits for the flow total, the time of the whole flow. Without them, the
     * report shows the flow total and does not gate it. They beat `step`, by
     * field.
     */
    flow?: MetricThresholds;
  };

/**
 * What `src/__tests__/load/config.ts` exports: the default load and the
 * optional default thresholds of a package.
 */
export type LoadTestConfig = {
  /**
   * Get the result of the run, one after another, once, when the last
   * scenario ended. The default is `[consoleReporter()]`. An empty list
   * prints no results. A project can write its own reporter: an object with
   * a `name` and an `onRunEnd` function.
   */
  reporters?: Reporter[];
  /**
   * Other backends that `before` and `after` call, as `ctx.apis.<name>`. Each
   * value is the name of the environment variable that holds the URL, for
   * example `{auth: 'LOAD_TESTS_AUTH_SERVICE_URL'}`. A run that needs the API
   * stops when one of these variables is not set. The load does not go to
   * these backends.
   */
  apis?: Record<string, string>;
  /**
   * Runs the load. The default is `artillery()`. A project can write its own
   * engine: an object with a `name` and a `run` function.
   */
  engine?: Engine;
  /**
   * The default load of the package: a list of phases, run one after
   * another. A flat load is one phase, for example
   * `[{duration: 60, arrivalRate: 10}]` (10 new vusers a second for 60
   * seconds). A ramp is `{duration: 60, arrivalRate: 1, rampTo: 10}`, and
   * `{pause: 10}` waits. A scenario can set its own `phases`, which replace
   * this list.
   */
  phases: Phase[];
  /**
   * Replaces the default token check (the token must outlive the phases
   * plus 120 seconds) for the scenarios of the package. The `tokenCheck` of
   * a scenario wins over this one.
   */
  tokenCheck?: TokenCheck;
  /**
   * Artillery `config` options that are merged into every scenario, for
   * example `{config: {http: {timeout: 30}}}`. Only the Artillery engine
   * reads this.
   */
  artillery?: {
    config?: ArtilleryConfig;
    /**
     * The names of more environment variables to pass to Artillery. By
     * default, Artillery gets only a short list (`PATH`, `HOME`, `HTTPS_PROXY`
     * and so on), so the secrets of a CI job stay out of `{{ $env.NAME }}`
     * and out of the plugins. A name that starts with `LOAD_TESTS_` is not
     * allowed. For example: `{env: ['MY_REGION']}`.
     */
    env?: string[];
    /**
     * The browsers that each browser scenario runs in, one run for each. The
     * label of a run ends with the browser: `<scenario> › chromium`. The
     * default is `[chromium()]`. To add a browser, write an Artillery engine
     * for it and list a `BrowserEngine` here. See the README.
     */
    browsers?: BrowserEngine[];
  };
  /**
   * Optional. When omitted, the library default applies (`errorRate` 1, `p95` 500). The order is endpoint, then
   * package, then library.
   */
  thresholds?: BrowserLimitOptions & {
    /** Limits for each endpoint that does not set its own. */
    default?: Thresholds;
  };
  /**
   * How many heavy APIs the package may have. The default is 0. A heavy API
   * is an endpoint with a `p95` limit above `P95_TARGETS.supportingApi`. The
   * count is the distinct ids over all scenarios, the skipped ones too, and
   * the same id counts once. The run fails when the count is above this
   * number. Raise it only for performance debt that the PR lists, with an
   * owner and a target date.
   */
  maxHeavyApis?: number;
  /**
   * The most seconds that the login of the pool may wait in total, when the
   * server answers 429 (too many requests). The default is 300. Each wait is
   * the `Retry-After` time of the answer. A pool of N users needs about
   * N divided by the login limit per minute, in minutes.
   */
  loginWaitSeconds?: number;
  /**
   * Used by `--since`. When a changed file matches one of these patterns
   * (relative to the workspace root), every scenario of the package runs.
   * Use it for what the package depends on and no scenario can list, for
   * example shared packages, migrations or a Dockerfile. It adds to the
   * built-in triggers: the other files of `src/__tests__/load`, the
   * package.json of the package, and the package.json and lockfile of the
   * root.
   */
  runAllWhen?: string[];
  /**
   * Used by `--since` and `check`. Patterns (relative to the workspace root)
   * of runtime files outside the folder of the package, for example the
   * services that the facade calls. A changed file that matches one of them
   * is reported in `uncoveredFiles` when no scenario covers it. The files of
   * the package folder are always checked.
   */
  runtimeFiles?: string[];
  /**
   * Used by `--since` and `check`. Changed files that need no scenario, for
   * example constants or types. Each entry has a `reason` that a reviewer
   * reads in the PR. These files are not reported in `uncoveredFiles`.
   */
  exempt?: Array<{pattern: string; reason: string}>;
  /**
   * Hide secrets in the output of Artillery. The login token, JWTs, and
   * `Bearer` values are always hidden: these rules cannot be turned off.
   * The rules here hide more.
   */
  mask?: MaskOptions;
  /**
   * How much of the output of Artillery prints on the console. The rest goes
   * to `.out/<scenario>.log`. `--verbose` prints all.
   */
  output?: OutputOptions;
};

/** Limits of the short console output, for each scenario. */
export type OutputOptions = {
  /** How many different failed requests print. The default is 3. */
  failedRequests?: number;
  /** How many different error lines print. The default is 3. */
  errorLines?: number;
};

/** Rules that hide secrets in the output of Artillery, line by line. */
export type MaskOptions = {
  /** Exact values to hide. A value of less than 8 characters is ignored. */
  secrets?: string[];
  /** Texts to hide, found by a regular expression. */
  patterns?: RegExp[];
  /** Names of variables or headers: the value in a line `name: value` is hidden. */
  names?: string[];
  /** The text that replaces a secret. The default is `<masked>`. */
  replacement?: string;
  /**
   * Runs last, on each line after the other rules. It can only hide more.
   * When it throws, the whole line is hidden.
   */
  custom?: (line: string) => string;
};

/**
 * Runs before the load of a scenario that sends `token()`, and only when
 * there is a login. Throw, or reject, to stop the run before the load
 * starts. The check can be async: the run waits for it.
 */
export type TokenCheck = (info: {
  /** The access token. */
  token: string;
  /** The claims of the token. Empty when the token is not a JWT. */
  claims: Record<string, unknown>;
  /** The load of the scenario. */
  phases: Phase[];
}) => void | Promise<void>;

export type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

/** Values that hooks share. They must survive `JSON.stringify`. */
export type Vars = Record<string, unknown>;

/** What `before` and `after` get. They run once per run, in the CLI. */
export type RunContext = {
  /**
   * Gives the access token and the claims of one pool user. Each call gives
   * the next user in turn, over the whole run, so that the calls of a hook
   * spread over the pool. The token and the claims belong to the same user.
   * `ctx.api` does not send the token: for a call that needs it, write
   * `ctx.api.with({headers: {authorization: `Bearer ${token}`}})`. Throws a
   * `ConfigError` when `LOAD_TESTS_USERS_FILE` is not set. `claims` is empty
   * when the token is not a JWT.
   */
  auth(): {token: string; claims: Record<string, unknown>};
  /** HTTP client for the application under test (`LOAD_TESTS_BASE_URL`). */
  api: Api;
  /**
   * HTTP clients for the other backends that `apis` in `config.ts` names, for
   * example `ctx.apis.auth`. They work like `ctx.api`, and send no token.
   * A name that `apis` does not have throws a `ConfigError`.
   */
  apis: Readonly<Record<string, Api>>;
  /**
   * Registers a cleanup for something that the hook made. Call it right
   * after the create, for example:
   *
   *     const customer = await ctx.api.post('/customers', {...});
   *     ctx.defer(() => ctx.api.delete(`/customers/${customer.id}`));
   *
   * The cleanups run at the end of the run, after `after`, the last one
   * first, so that a row goes before the rows it depends on. They run also
   * when `before` stopped half way, when the load failed, and after a
   * signal. A cleanup can use `ctx.api`: after a signal the client works
   * again for it, although the signal stops the requests of `before`. A
   * cleanup that fails does not stop the others, but it fails the run.
   */
  defer(cleanup: () => unknown): void;
};

/** What `afterEach` gets. It runs in an Artillery worker. */
export type UserContext = {
  /** Copy of the run's `vars`, with what earlier hooks of this user added. */
  vars: Vars;
};

/** What `beforeEach` gets. It runs in an Artillery worker. */
export type BeforeEachContext = UserContext & {
  /**
   * Count of virtual users this worker has started, from 0. It is not unique
   * in the run: every worker counts from 0. For a unique value, write
   * `randomString()` in a request.
   */
  vu: number;
};

export type HookRequest = {
  url: string;
  headers: Record<string, string>;
  json?: unknown;
};

export type HookResponse = {
  statusCode: number;
  body?: unknown;
};

export type RequestOptions = Thresholds & {
  /** Options that only the Artillery engine reads. */
  artillery?: ArtilleryRequestOptions;
  /** Fills the `{name}` parts of the path. */
  pathParams?: Record<string, string | number | Value>;
  /**
   * The query string. A number or a boolean becomes its text. For a text
   * with a value inside, use `template`.
   */
  query?: Record<string, string | number | boolean | Value>;
  /**
   * The JSON body. A value works at any depth, through plain objects and
   * arrays. A Date or a class instance is sent as it is.
   */
  json?: unknown;
  headers?: HeaderMap;
  /**
   * Runs in a worker before each send. Only its arguments and JavaScript
   * globals can be used, because the transpiler copies its source.
   */
  beforeRequest?: (req: HookRequest, ctx: {vars: Vars}) => void;
  /** Runs in a worker after each response. Same rules as `beforeRequest`. */
  afterResponse?: (
    req: HookRequest,
    res: HookResponse,
    ctx: {vars: Vars},
  ) => void;
};

export type LoadRequest = {
  kind: 'request';
  /** `METHOD /path/{param}`. Results use this id. */
  id: string;
  method: Method;
  path: string;
  options: RequestOptions;
};

/** A flow step that holds flow items. They are built with `load.get(...)`. */
type NestedStep = {loop: FlowItem[]} & LoopOptions;

/** An Artillery flow step: a typed Artillery step, or a nested one. */
export type StepInput = Exclude<HttpFlowStep, {loop: unknown}> | NestedStep;

/** An Artillery flow step that the library passes on. */
export type RawStep = {
  kind: 'raw';
  /** The requests in `loop` get transpiled like any request. */
  step: StepInput;
};

/**
 * Requests that run at the same time in one virtual user. Build it with
 * `load.parallel`. It holds requests only: no raw steps, no other group.
 */
export type ParallelGroup = {
  kind: 'parallel';
  requests: LoadRequest[];
  /** The largest number of requests that run at the same time. */
  limit?: number;
};

/** One entry of the flow of a scenario. */
export type FlowItem = LoadRequest | RawStep | ParallelGroup;

export type Hooks = {
  /**
   * Runs once per run, before the load. Puts what the scenario needs in
   * `vars`, for example the id of an order. When it throws, no load starts.
   * A text in `vars` must not hold `{{`: the run stops before the load.
   */
  before?: (ctx: RunContext, vars: Vars) => Promise<void>;
  /**
   * Runs once per run, always: after the load, and after a failed `before`
   * or a failed run. `vars` holds what `before` set before it stopped.
   */
  after?: (ctx: RunContext, vars: Vars) => Promise<void>;
  /**
   * Runs in a worker, when a virtual user starts. Returns the vars for this
   * user. It must be pure and can use only its argument and JavaScript
   * globals, because the transpiler copies its source into the worker. A
   * text in the result must not hold `{{`: the user fails.
   */
  beforeEach?: (ctx: BeforeEachContext) => Vars;
  /** Runs in a worker, when the flow of a user ends without an error. */
  afterEach?: (ctx: UserContext) => void;
};

/**
 * The options of `load.describe`, and of `load.it` too. The scenario gets
 * the merged values: `it` beats the inner `describe`, which beats the outer
 * one.
 */
export type GroupOptions = BrowserLimitOptions & {
  /**
   * Headers for every request of the scenario. A request header with the
   * same name (any case) wins. A value works as in a request header, for
   * example `{authorization: template`Bearer ${token()}`}`. Headers of
   * different layers merge by name.
   */
  headers?: HeaderMap;
  /**
   * The load. It replaces the `phases` of config.ts and of the layers
   * around: there is no merge.
   */
  phases?: Phase[];
  /**
   * Limits for every endpoint of the scenario. They beat `thresholds.default`
   * of config.ts, and a request option beats them. Layers merge by field.
   */
  thresholds?: Thresholds;
};

export type ScenarioOptions = Hooks &
  GroupOptions & {
    /**
     * Replaces the token check of config.ts and the default one for this
     * scenario. Throw to stop the run.
     */
    tokenCheck?: TokenCheck;
    /**
     * The files that the scenario covers: patterns relative to the workspace
     * root, for example `services/deal-service/src/**`. With `--since`, the
     * scenario runs when a changed file matches one. It is set on the scenario
     * only: a `load.describe` does not pass it down. Wildcards do not match
     * dotfiles.
     */
    covers?: string[];
    /** Options that only the Artillery engine reads. */
    artillery?: ArtilleryScenarioOptions;
  };

/** What every scenario has, from `load.it` and from `load.browser`. */
type ScenarioBase = {
  name: string;
  /** The names of the `load.describe` blocks around the scenario, outermost first. */
  group?: string[];
  /** Set by `.only` on the scenario, or on a `load.describe` around it. */
  only?: boolean;
  /** Set by `.skip` on the scenario, or on a `load.describe` around it. It wins over `only`. */
  skip?: boolean;
};

/** A scenario of `load.it`. */
export type HttpScenario = ScenarioBase &
  ScenarioOptions & {
    requests: FlowItem[];
    browser?: undefined;
  };

/**
 * A scenario of `load.browser`. It has only what a browser scenario uses.
 * It has no requests, so it has no headers or thresholds. Only the run-level
 * hooks `before` and `after` stay: they run once, in the CLI, and their API
 * client uses `LOAD_TESTS_BASE_URL`. A hook per user or per request has no
 * use here. The other options are typed as `undefined`, so that code for both kinds of scenario can read them.
 */
export type BrowserScenario = ScenarioBase &
  BrowserLimitOptions &
  Pick<GroupOptions, 'phases'> &
  Pick<Hooks, 'before' | 'after'> &
  Pick<ScenarioOptions, 'covers'> & {
    [
      Unused in Exclude<
        keyof ScenarioOptions,
        keyof BrowserLimitOptions | 'phases' | 'before' | 'after' | 'covers'
      >
    ]?: undefined;
  } & {
    requests?: undefined;
    browser: {
      flow: BrowserFlow;
      /** The `steps` option. */
      steps?: Record<string, MetricThresholds>;
      /** The `flow` option. */
      flowLimits?: MetricThresholds;
      /**
       * The built file that registers the scenario. The loader sets it. Each
       * worker of Artillery loads this file again, to get the flow.
       */
      file?: string;
      /** The name of the browser of this run. The loader sets it. */
      browserName?: string;
      /**
       * The label under which the flow registered, before the loader added
       * the browser. The worker finds the flow by it. The loader sets it.
       */
      registeredLabel?: string;
    };
  };

/** What `load.it` or `load.browser` registers. `browser` tells them apart. */
export type Scenario = HttpScenario | BrowserScenario;

/** What an `HttpError` carries from the response. */
export type HttpErrorDetails = {
  method: string;
  /** The path with the query. */
  path: string;
  status: number;
  statusText: string;
  headers: Headers;
  /** The body as text. It is always set. */
  body: string;
  /** The body parsed, when the response said it is JSON. */
  data: unknown;
};
