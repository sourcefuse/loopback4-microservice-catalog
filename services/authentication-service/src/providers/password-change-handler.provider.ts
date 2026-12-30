// Copyright (c) 2023 Sourcefuse Technologies
//
// This software is released under the MIT License.
// https://opensource.org/licenses/MIT
import {inject, Provider} from '@loopback/core';
import type {UserTokenRevocationService} from '../services';
import {PasswordChangeHandlerFn} from './types';

/**
 * Runs after a password was changed or reset. By default it ends every session
 * of the user in all tenants, since the password is shared by all of them.
 */
export class PasswordChangeHandlerProvider implements Provider<PasswordChangeHandlerFn> {
  constructor(
    @inject('services.UserTokenRevocationService')
    private readonly tokenRevocation: UserTokenRevocationService,
  ) {}

  value(): PasswordChangeHandlerFn {
    return async user => {
      if (user.id) {
        await this.tokenRevocation.revokeUserTokens(user.id);
      }
    };
  }
}
