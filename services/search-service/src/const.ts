// Copyright (c) 2023 Sourcefuse Technologies
//
// This software is released under the MIT License.
// https://opensource.org/licenses/MIT
export const DEFAULT_COLUMNS = ['name', 'data'];
export const DEFAULT_RECENTS = 5;
export const TWO = 2;
export const THREE = 3;
export const DEFAULT_TOKEN_JOIN_OPERATOR = '<->';
/** Most copies of a search the PostgreSQL builder ORs together (see `_formatAndSanitize`). */
export const MAX_QUERY_VARIANTS = 16;

/**
 * PostgreSQL's default English stop words (`tsearch_data/english.stop`).
 * `to_tsquery` drops these, so a search part made of one of them would not
 * constrain the match.
 */
export const PSQL_ENGLISH_STOP_WORDS = new Set(
  (
    'i me my myself we our ours ourselves you your yours yourself yourselves ' +
    'he him his himself she her hers herself it its itself they them their ' +
    'theirs themselves what which who whom this that these those am is are ' +
    'was were be been being have has had having do does did doing a an the ' +
    'and but if or because as until while of at by for with about against ' +
    'between into through during before after above below to from up down ' +
    'in out on off over under again further then once here there when where ' +
    'why how all any both each few more most other some such no nor not only ' +
    'own same so than too very s t can will just don should now'
  ).split(' '),
);

export enum Errors {
  QUERY_MISSING = 'Missing query',
  NO_MODELS = 'No Models configured for SearchComponent',
  OFFSET_WITH_TYPE = 'Offset is not allowed with limitByType option',
  OFFSET_WITHOUT_LIMIT = 'Offset is not allowed without limit',
  TYPE_WITHOUT_LIMIT = 'limitByType is not allowed without limit',
  INVALID_ORDER = 'Invalid order format',
  UNSUPPORTED_CONNECTOR = 'Unsupported Connector',
  MISSING_MATCH = 'Missing match parameter',
  ATLEAST_ONE_CONFIG = 'Must provide atleast one search configuration',
  NO_COLUMNS_TO_MATCH = 'No columns to match',
  USER_MISSING = 'User Missing while saving recent search',
  AUTHENTICATION_SETUP = 'Must provide authentication and authorization config for controller when using default sequence',
  FAILED = 'Unknown Failure',
  NO_RECENT = 'No recent searches by this user',
  DB_ERROR = 'Error while fetching data from database',
  UNKNOWN_PROPERTY = 'Unknown Property',
  INVALID_WHERE_OPERATOR = 'Invalid Where Operator',
  EXACTLY_TWO_VALUES_FOR_BETWEEN = 'between operator expects exactly two values',
  INVALID_TOKEN_JOIN_OPERATOR = "Invalid tokenJoinOperator, expected '<->', '&' or '<N>' with N from 0 to 16384",
}

export enum CONNECTORS {
  POSTGRESQL = 'postgresql',
  MYSQL = 'mysql',
}
