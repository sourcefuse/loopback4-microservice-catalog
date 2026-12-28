// Copyright (c) 2023 Sourcefuse Technologies
//
// This software is released under the MIT License.
// https://opensource.org/licenses/MIT
import {Model} from '@loopback/repository';
import {RestApplication} from '@loopback/rest';
import {expect} from '@loopback/testlab';
import {SearchServiceComponent} from '../../component';
import {SearchServiceConfig} from '../../types';

describe('SearchServiceComponent', () => {
  it('should fail at startup on an invalid tokenJoinOperator', () => {
    for (const tokenJoinOperator of ['<16385>', '|', '<1.5>']) {
      const config = {
        models: [],
        tokenJoinOperator,
      } as unknown as SearchServiceConfig<Model>;
      expect(
        () =>
          new SearchServiceComponent(
            new RestApplication({rest: {port: 0}}),
            config,
          ),
      ).to.throw(/Invalid tokenJoinOperator.*got/);
    }
  });
});
