// Copyright (c) 2023 Sourcefuse Technologies
//
// This software is released under the MIT License.
// https://opensource.org/licenses/MIT
import {
  AnyObject,
  DataObject,
  Model,
  ShortHandEqualType,
} from '@loopback/repository';
import {HttpErrors} from '@loopback/rest';
import {
  DEFAULT_TOKEN_JOIN_OPERATOR,
  Errors,
  MAX_QUERY_VARIANTS,
  PSQL_ENGLISH_STOP_WORDS,
} from '../../const';
import {SearchQuery} from '../../models';
import {ColumnMap, TokenJoinOperator} from '../../types';
import {SearchQueryBuilder} from '../base';

export type PsqlQueryBuilderOptions = {
  tokenJoinOperator?: TokenJoinOperator;
};

/** Largest distance PostgreSQL accepts in a `<N>` phrase operator. */
export const MAX_PHRASE_DISTANCE = 16384;

const TRAILING_SEPARATORS = new Set(['.', ',', '-', '/', '@', '_']);

/**
 * Removes separators at the end of a term (`ABC-`, `docs/`). A loop rather
 * than a `[...]+$` regex, which backtracks in quadratic time on a long run of
 * separators that is not at the end.
 */
function trimTrailingSeparators(term: string): string {
  let end = term.length;
  while (end > 0 && TRAILING_SEPARATORS.has(term[end - 1])) {
    end--;
  }
  return term.slice(0, end);
}

/** One way of writing a search term in a tsquery. */
type TermForm = {
  text: string;
  /**
   * Positions taken by stop words at the end of the term that `to_tsquery`
   * drops, e.g. 1 for `Follow-up` (`up`). The operator after the term adds
   * them back.
   */
  gap: number;
};

/**
 * Checks that `operator` is a valid `tokenJoinOperator`: `<->`, `&` or `<N>`
 * with `N` from 0 to {@link MAX_PHRASE_DISTANCE}. The operator is placed into
 * the tsquery string, so only these values are allowed.
 */
export function isValidTokenJoinOperator(operator: unknown): boolean {
  if (operator === '<->' || operator === '&') {
    return true;
  }
  const distance =
    typeof operator === 'string' ? /^<(0|[1-9]\d{0,4})>$/.exec(operator) : null;
  return !!distance && Number(distance[1]) <= MAX_PHRASE_DISTANCE;
}

export class PsqlQueryBuilder<T extends Model> extends SearchQueryBuilder<T> {
  unionString = ' UNION ALL ';
  schema: string;
  _placeholderIndex = 1;
  tokenJoinOperator: TokenJoinOperator;

  constructor(
    query: DataObject<SearchQuery>,
    schema?: string,
    options?: PsqlQueryBuilderOptions,
  ) {
    super(query, schema);
    const operator = options?.tokenJoinOperator ?? DEFAULT_TOKEN_JOIN_OPERATOR;
    if (!isValidTokenJoinOperator(operator)) {
      throw new HttpErrors.InternalServerError(
        Errors.INVALID_TOKEN_JOIN_OPERATOR,
      );
    }
    this.tokenJoinOperator = operator;
  }

  search(
    model: typeof Model,
    columns: Array<keyof T> | ColumnMap<T>,
    ignoreColumns: (keyof T)[],
  ) {
    const tableName = this.getTableName(model);
    const sourceName = this.getModelName(model);
    const schemaName = this.getSchemaName(model);
    const {columnList, selectors} = this.getColumnListFromArrayOrMap(
      model,
      columns,
      ignoreColumns,
    );

    if (!columnList) {
      throw new HttpErrors.BadRequest(Errors.NO_COLUMNS_TO_MATCH);
    }

    const where = this.whereBuild(model, this.query.where?.[sourceName]);
    const whereClause = [
      `to_tsvector(${schemaName}.f_concat_ws(' ', ${columnList})) @@ to_tsquery($1)`,
    ];
    if (where.sql) {
      whereClause.push(where.sql);
    }

    let query = `SELECT ${selectors}, '${sourceName}' as source, ts_rank_cd(to_tsvector(${schemaName}.f_concat_ws(' ', ${columnList})), to_tsquery($1)) as rank 
    from ${schemaName}.${tableName} where ${whereClause.join(' AND ')}`;
    query = query.replace('\n', '');

    this.baseQueryList.push({
      sql: query,
      params: where.params,
    });
  }

  paramString(index: number) {
    return `$${index}`;
  }

  paramsBuild(param: string): AnyObject | Array<AnyObject | string> {
    const params = this.baseQueryList.reduce(
      (t: ShortHandEqualType[], v) => [...t, ...v.params],
      [],
    );
    return [this._formatAndSanitize(param), ...params];
  }

  getModelName(model: typeof Model) {
    const mappedName = this.modelNameMap.get(model.name);
    return (
      mappedName ??
      model.definition?.settings?.postgresql?.table ??
      model.modelName ??
      model.name.toLowerCase()
    );
  }

  getSchemaName(model: typeof Model) {
    return (
      this.schema ?? model.definition?.settings?.postgresql?.schema ?? `public`
    );
  }

  _formatAndSanitize(param: string) {
    const terms = param
      // drop tsquery syntax (`! & | < > ( ) : ' * ...`) but keep characters
      // that PostgreSQL's parser treats as part of a token (`1.5`, `ABC-123`,
      // `a/b`, `john@x.com`, `snake_case`), so the query is tokenized the
      // same way as the indexed text
      .replace(/[^A-Za-z0-9.,\-/@_\s]/g, ' ')
      .split(/\s+/)
      // drop dangling separators, e.g. a half-typed `ABC-` or `docs/`
      .map(p => trimTrailingSeparators(p.replace(/^[.,/@_]+/, '')))
      .filter(p => /[A-Za-z0-9]/.test(p))
      .map(p => this._formatTerm(p));

    // a term that cannot be grouped is tried in each of its forms by repeating
    // the whole query, e.g. `N/A Status` ->
    // `(N/A:*<->Status:*)|(N:*<->A:*<->Status:*)`
    const choices = terms.map(t => (t.groupable ? [t.grouped] : t.options));
    const variantCount = choices.reduce((n, c) => n * c.length, 1);
    const variants =
      variantCount > MAX_QUERY_VARIANTS
        ? // too many to repeat: use the form earlier versions built, so the
          // query still finds everything it used to
          [terms.map(t => (t.groupable ? t.grouped : t.legacy))]
        : choices.reduce<TermForm[][]>(
            (acc, options) => acc.flatMap(v => options.map(o => [...v, o])),
            [[]],
          );
    const queries = variants.map(v =>
      v
        .map((form, i) =>
          i === v.length - 1 ? form.text : form.text + this._joinAfter(form),
        )
        .join(''),
    );
    return queries.length === 1
      ? queries[0]
      : queries.map(q => `(${q})`).join('|');
  }

  /**
   * The operator that joins a term to the next one. `to_tsquery` drops stop
   * words at the end of a term (`up` in `Follow-up`) together with the
   * positions they take in the text, so a phrase operator is widened by that
   * many positions: `Follow-up:*<2>Meeting:*` finds `Follow-up Meeting`, and
   * still not `Follow-up X Meeting`. `&` has no positions to keep.
   */
  _joinAfter(form: TermForm) {
    const operator = this.tokenJoinOperator;
    if (!form.gap || operator === '&') {
      return operator;
    }
    const distance = operator === '<->' ? 1 : Number(operator.slice(1, -1));
    return `<${Math.min(distance + form.gap, MAX_PHRASE_DISTANCE)}>`;
  }

  /**
   * Works out the tsquery forms of one sanitized term. A term with
   * punctuation inside (`Alpha/Beta`, `john.doe@example.com`) matches any of:
   * - the term as typed (`Alpha/Beta Project`),
   * - the term split on `/`, `@` and `_` (`legacy`), which is how earlier
   *   versions built it, so nothing they found is lost,
   * - the term split on every separator, so it is also found when the stored
   *   text has spaces instead (`Alpha Beta Project`, `john doe example com`).
   *   Skipped when a part is a stop word: `to_tsquery` drops those, which
   *   would leave a looser match than the term (`U.S.A` -> `u:*`).
   * Parts of one term are always joined with `<->`, whatever
   * `tokenJoinOperator` is.
   *
   * `legacy` is exactly the form versions before the fix for issue #2599
   * built for a term; it is kept so that no search finds fewer rows than it
   * used to, and can be dropped once that is no longer needed.
   *
   * The forms can be grouped as `(a|b|c)` unless `legacy` holds a stop word:
   * `to_tsquery` drops it, and inside a group the gap it leaves is lost too,
   * so `(N/A:*|N:*<->A:*)<->Status:*` would no longer find `N A Status`.
   */
  _formatTerm(term: string) {
    const splitOn = (separators: RegExp) =>
      term.split(separators).filter(p => /[A-Za-z0-9]/.test(p));
    const isStopWord = (p: string) =>
      PSQL_ENGLISH_STOP_WORDS.has(p.toLowerCase());
    const hasStopWord = (parts: string[]) => parts.some(isStopWord);
    const toForm = (parts: string[]): TermForm => ({
      text: parts.map(p => `${p}:*`).join('<->'), // prefix match
      gap: this._trailingStopWords([...parts].pop() ?? ''),
    });

    const options = [toForm([term])];
    const legacyParts = splitOn(/[/@_]+/);
    const legacy = toForm(legacyParts);
    options.push(legacy);
    // a single part means the separator was only a sign, e.g. `-123`
    const parts = splitOn(/[.,\-/@_]+/);
    if (parts.length > 1 && !hasStopWord(parts)) {
      options.push(toForm(parts));
    }
    const unique = options.filter(
      (o, i) => options.findIndex(x => x.text === o.text) === i,
    );
    // a group can only be followed by one operator, so its forms must leave
    // the same gap
    const sameGap = unique.every(o => o.gap === unique[0].gap);
    return {
      options: unique,
      legacy,
      groupable: unique.length === 1 || (!hasStopWord(legacyParts) && sameGap),
      grouped:
        unique.length === 1
          ? unique[0]
          : {
              text: `(${unique.map(o => o.text).join('|')})`,
              gap: unique[0].gap,
            },
    };
  }

  /**
   * Counts the stop words at the end of a hyphenated word, which `to_tsquery`
   * drops: 1 for `Follow-up`, 2 for `Pick-me-up`, 0 for `in-house`.
   * Only a plain hyphenated word is split by PostgreSQL; `v2.0-up`, `a.b-in`
   * or `x/y-up` stay one token, nothing is dropped, so they count 0.
   */
  _trailingStopWords(word: string) {
    if (!/^[A-Za-z0-9]+(?:-[A-Za-z0-9]+)+$/.test(word)) {
      return 0;
    }
    const parts = word.split('-');
    let count = 0;
    for (
      let i = parts.length - 1;
      i >= 0 && PSQL_ENGLISH_STOP_WORDS.has(parts[i].toLowerCase());
      i--
    ) {
      count++;
    }
    return count;
  }
}
