// Copyright (c) 2023 Sourcefuse Technologies
//
// This software is released under the MIT License.
// https://opensource.org/licenses/MIT
import {buildTestsRunner} from '../runner';
import {isValidTokenJoinOperator, PsqlQueryBuilder} from '../../../classes';
import {expect} from '@loopback/testlab';
import {testModelList, testModelListWithIdentifier} from '../..';
import {AnyObject} from '@loopback/repository';

describe('PostgreSQL QueryBuilder', () => {
  const FOLLOW_UP_MEETING = 'Follow-up Meeting';
  const queryPart =
    " from public.TestSearchedCustom where to_tsvector(public.f_concat_ws(' ', about, identifier)) @@ to_tsquery($1))";

  describe('_formatAndSanitize', () => {
    const format = (input: string) =>
      (new PsqlQueryBuilder({match: 'test'}) as AnyObject)._formatAndSanitize(
        input,
      );

    it('should preserve dots in search terms', () => {
      expect(format('Deal 10.1')).to.equal('Deal:*<->(10.1:*|10:*<->1:*)');
    });

    it('should handle project names with dots', () => {
      expect(format('testlift.QA')).to.equal(
        '(testlift.QA:*|testlift:*<->QA:*)',
      );
    });

    it('should handle multiple dots in different positions', () => {
      expect(format('Project.Alpha.Beta')).to.equal(
        '(Project.Alpha.Beta:*|Project:*<->Alpha:*<->Beta:*)',
      );
    });

    it('should handle mix of dots and special characters', () => {
      expect(format('Deal.10 & Test.1.5')).to.equal(
        '(Deal.10:*|Deal:*<->10:*)<->(Test.1.5:*|Test:*<->1:*<->5:*)',
      );
    });

    it('should handle complex search with dots and spaces', () => {
      expect(format('Version 2.5 (Release)')).to.equal(
        'Version:*<->(2.5:*|2:*<->5:*)<->Release:*',
      );
    });

    it('should leave terms without inner punctuation as a single prefix match', () => {
      expect(format('RCP Project (Phase 1)')).to.equal(
        'RCP:*<->Project:*<->Phase:*<->1:*',
      );
      // a leading sign is part of the token, not a separator between parts
      expect(format('-123')).to.equal('-123:*');
    });

    it('should match hyphenated terms as typed or as separate words', () => {
      expect(format('Project ABC-123 (Test)')).to.equal(
        'Project:*<->(ABC-123:*|ABC:*<->123:*)<->Test:*',
      );
    });

    it('should match terms with slashes, @ and underscores as typed or as separate words', () => {
      expect(format('Alpha/Beta Project')).to.equal(
        '(Alpha/Beta:*|Alpha:*<->Beta:*)<->Project:*',
      );
      expect(format('john.doe@example.com report')).to.equal(
        '(john.doe@example.com:*|john.doe:*<->example.com:*|john:*<->doe:*<->example:*<->com:*)<->report:*',
      );
      expect(format('RCP_Project [v2]')).to.equal(
        '(RCP_Project:*|RCP:*<->Project:*)<->v2:*',
      );
    });

    it('should treat a run of separators inside a term as one break', () => {
      expect(format('x..y')).to.equal('(x..y:*|x:*<->y:*)');
    });

    it('should not split on every separator when a part is a stop word', () => {
      // `to_tsquery` drops stop words, so `U:*<->S:*<->A:*` would become `u:*`
      expect(format('U.S.A')).to.equal('U.S.A:*');
      expect(format('Project.A')).to.equal('Project.A:*');
      expect(format('Re-Or')).to.equal('Re-Or:*');
    });

    it('should repeat the query per form when a legacy part is a stop word', () => {
      // grouping would lose the gap left by the dropped stop word, so
      // `(N/A:*|N:*<->A:*)<->Status:*` would no longer find `N A Status`
      expect(format('N/A Status')).to.equal(
        '(N/A:*<->Status:*)|(N:*<->A:*<->Status:*)',
      );
      expect(format('Alpha/Be')).to.equal('(Alpha/Be:*)|(Alpha:*<->Be:*)');
      expect(format('and/or')).to.equal('(and/or:*)|(and:*<->or:*)');
      // other terms stay grouped inside each copy
      expect(format('Alpha/Beta N/A')).to.equal(
        '((Alpha/Beta:*|Alpha:*<->Beta:*)<->N/A:*)|((Alpha/Beta:*|Alpha:*<->Beta:*)<->N:*<->A:*)',
      );

      const andBuilder = new PsqlQueryBuilder({match: 'test'}, undefined, {
        tokenJoinOperator: '&',
      });
      expect(
        (andBuilder as AnyObject)._formatAndSanitize('N/A Status'),
      ).to.equal('(N/A:*&Status:*)|(N:*<->A:*&Status:*)');
    });

    it('should fall back to the legacy form when there would be too many copies', () => {
      // 2^5 = 32 copies is over the limit of 16
      expect(format('N/A N/A N/A N/A N/A')).to.equal(
        'N:*<->A:*<->N:*<->A:*<->N:*<->A:*<->N:*<->A:*<->N:*<->A:*',
      );
      // 2^4 = 16 copies is still allowed
      expect(format('N/A N/A N/A N/A').split(')|(')).to.have.length(16);
    });

    it('should drop dangling separators and tsquery syntax', () => {
      expect(format('ABC- docs/ Deal.')).to.equal('ABC:*<->docs:*<->Deal:*');
      expect(format(String.raw`a:b | c & !d 'e' * \ -- / @`)).to.equal(
        'a:*<->b:*<->c:*<->d:*<->e:*',
      );
    });

    it('should join terms with the configured tokenJoinOperator', () => {
      const andBuilder = new PsqlQueryBuilder({match: 'test'}, undefined, {
        tokenJoinOperator: '&',
      });
      // parts of one term stay adjacent (`<->`) whatever the join operator is
      expect(
        (andBuilder as AnyObject)._formatAndSanitize('Project ABC-123 (Test)'),
      ).to.equal('Project:*&(ABC-123:*|ABC:*<->123:*)&Test:*');

      const distanceBuilder = new PsqlQueryBuilder({match: 'test'}, undefined, {
        tokenJoinOperator: '<2>',
      });
      expect(
        (distanceBuilder as AnyObject)._formatAndSanitize('Project Test'),
      ).to.equal('Project:*<2>Test:*');
    });

    it('should widen the join after a word ending in stop words (issue #2599)', () => {
      // `to_tsquery` drops `up` but the text keeps its position
      expect(format(FOLLOW_UP_MEETING)).to.equal('Follow-up:*<2>Meeting:*');
      expect(format('Sign-In Page notes')).to.equal(
        'Sign-In:*<2>Page:*<->notes:*',
      );
      expect(format('Pick-me-up Gift')).to.equal('Pick-me-up:*<3>Gift:*');
      // every part is a stop word
      expect(format('in-on Next')).to.equal('in-on:*<3>Next:*');
      // stop words that are not at the end keep their position in the phrase
      expect(format('in-house Team')).to.equal('in-house:*<->Team:*');
      expect(format('state-of-the-art design')).to.equal(
        'state-of-the-art:*<->design:*',
      );
      // PostgreSQL keeps these as one token, so nothing is dropped
      expect(format('v2.0-up Build')).to.equal('v2.0-up:*<->Build:*');
      expect(format('U.S-a Next')).to.equal('U.S-a:*<->Next:*');
      // the as-typed form is one token (no gap), the split form drops `up`
      expect(format('Alpha/Follow-up Next')).to.equal(
        '(Alpha/Follow-up:*<->Next:*)|(Alpha:*<->Follow-up:*<2>Next:*)',
      );
      // nothing to widen after the last word
      expect(format('Meeting Follow-up')).to.equal('Meeting:*<->Follow-up:*');
    });

    it('should widen the join after a stop word for `<N>` but not `&`', () => {
      const build = (tokenJoinOperator: '&' | `<${number}>`) =>
        new PsqlQueryBuilder({match: 'test'}, undefined, {
          tokenJoinOperator,
        }) as AnyObject;
      expect(build('<2>')._formatAndSanitize(FOLLOW_UP_MEETING)).to.equal(
        'Follow-up:*<3>Meeting:*',
      );
      expect(build('&')._formatAndSanitize(FOLLOW_UP_MEETING)).to.equal(
        'Follow-up:*&Meeting:*',
      );
      // never above PostgreSQL's limit
      expect(build('<16384>')._formatAndSanitize(FOLLOW_UP_MEETING)).to.equal(
        'Follow-up:*<16384>Meeting:*',
      );
    });

    it('should accept phrase distances up to 16384 only', () => {
      expect(isValidTokenJoinOperator('<->')).to.be.true();
      expect(isValidTokenJoinOperator('&')).to.be.true();
      expect(isValidTokenJoinOperator('<0>')).to.be.true();
      expect(isValidTokenJoinOperator('<16384>')).to.be.true();
      expect(isValidTokenJoinOperator('<16385>')).to.be.false();
      expect(isValidTokenJoinOperator('<99999>')).to.be.false();
      expect(isValidTokenJoinOperator('<123456>')).to.be.false();
      expect(isValidTokenJoinOperator('<1.5>')).to.be.false();
      expect(isValidTokenJoinOperator('<-1>')).to.be.false();
      expect(isValidTokenJoinOperator('<00002>')).to.be.false();
      expect(isValidTokenJoinOperator('|')).to.be.false();
      expect(isValidTokenJoinOperator(2)).to.be.false();
      expect(
        () =>
          new PsqlQueryBuilder({match: 'test'}, undefined, {
            tokenJoinOperator: '<16385>',
          }),
      ).to.throw(/Invalid tokenJoinOperator/);
    });

    it('should reject an unknown tokenJoinOperator', () => {
      expect(
        () =>
          new PsqlQueryBuilder({match: 'test'}, undefined, {
            tokenJoinOperator: "|') OR 1=1 --" as unknown as '&',
          }),
      ).to.throw(/Invalid tokenJoinOperator/);
    });
  });
  describe(
    'with match parameter',
    buildTestsRunner(
      PsqlQueryBuilder,
      [
        {
          params: {},
          it: 'should build a query with no options',
          expects:
            "(SELECT description, name, 'TestSearched' as source, ts_rank_cd(to_tsvector(public.f_concat_ws(' ', description, name)), to_tsquery($1)) as rank    " +
            " from public.TestSearched where to_tsvector(public.f_concat_ws(' ', description, name)) @@ to_tsquery($1))" +
            ' UNION ALL ' +
            "(SELECT about as description, identifier as name, 'TestSearchedCustom' as source, ts_rank_cd(to_tsvector(public.f_concat_ws(' ', about, identifier))," +
            ` to_tsquery($1)) as rank    ${queryPart}` +
            ' ORDER BY rank DESC',
        },
      ],
      'match',
      ['match:*'],
      expect,
      testModelList,
    ),
  );
  describe(
    'with custom identifier',
    buildTestsRunner(
      PsqlQueryBuilder,
      [
        {
          params: {},
          it: 'should build a query with no options',
          expects:
            "(SELECT description, name, 'TestSearched' as source, ts_rank_cd(to_tsvector(public.f_concat_ws(' ', description, name)), to_tsquery($1)) as rank    " +
            " from public.TestSearched where to_tsvector(public.f_concat_ws(' ', description, name)) @@ to_tsquery($1))" +
            ' UNION ALL ' +
            "(SELECT about as description, identifier as name, 'TestSearchedCustom' as source, ts_rank_cd(to_tsvector(public.f_concat_ws(' ', about, identifier))," +
            ` to_tsquery($1)) as rank    ${queryPart}` +
            ' UNION ALL ' +
            "(SELECT about as description, identifier as name, 'CustomIdentifier' as source," +
            ` ts_rank_cd(to_tsvector(public.f_concat_ws(' ', about, identifier)), to_tsquery($1)) as rank    ${queryPart}` +
            ' ORDER BY rank DESC',
        },
      ],
      'match',
      ['match:*'],
      expect,
      testModelListWithIdentifier,
    ),
  );
});
