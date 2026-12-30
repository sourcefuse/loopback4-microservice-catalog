// Copyright (c) 2023 Sourcefuse Technologies
//
// This software is released under the MIT License.
// https://opensource.org/licenses/MIT
import {Client, expect, sinon} from '@loopback/testlab';
import {
  AuthenticateErrorKeys,
  RevokedTokenRepository,
  RoleTypes,
} from '@sourceloop/core';
import {Strategies} from 'loopback4-authentication';
import {AuthServiceBindings} from '../../keys';
import {BearerTokenVerifyProvider} from '../../modules/auth';
import {
  AuthClientRepository,
  RoleRepository,
  UserRepository,
  UserTenantRepository,
} from '../../repositories';
import {TestingApplication} from '../fixtures/application';
import {TestHelperKey} from '../fixtures/keys';
import {TestHelperService} from '../fixtures/services';
import {setupApplication} from './test-helper';

const OLD_PASSWORD = 'old_test_password';
const NEW_PASSWORD = 'new_test_password';
const CLIENT = {
  // eslint-disable-next-line @typescript-eslint/naming-convention
  client_id: 'web',
  // eslint-disable-next-line @typescript-eslint/naming-convention
  client_secret: 'test',
};

type Session = {accessToken: string; refreshToken: string};

describe('Sessions of a user after a password change', function (this: Mocha.Suite) {
  // `nextSecond` alone can take one of the default two seconds.
  this.timeout(10000);

  const originalEnv = {...process.env};
  let app: TestingApplication;
  let client: Client;

  beforeEach(async () => {
    process.env.JWT_ISSUER = 'test';
    process.env.ENCRYPTION_KEY = '0123456789ABCDEF0123456789ABCDEF';
    process.env.JWT_PRIVATE_KEY_PASSPHRASE = 'jwt_private_key_passphrase';
    process.env.USER_TEMP_PASSWORD = OLD_PASSWORD;
    ({app, client} = await setupApplication());
    app
      .bind(Strategies.Passport.BEARER_TOKEN_VERIFIER)
      .toProvider(BearerTokenVerifyProvider);
    await givenUsers();
    await client.post('/connect/generate-keys').send().expect(204);
  });

  afterEach(async () => {
    sinon.restore();
    await app.stop();
    process.env = {...originalEnv};
  });

  it('ends every session of the user when the password is changed', async () => {
    const laptop = await login('alice');
    const phone = await login('alice');
    const other = await login('bob');
    await nextSecond();

    await changePassword(laptop).expect(200);

    await expectEnded(laptop);
    await expectEnded(phone);
    await expectActive(other);
    await expectActive(await login('alice', NEW_PASSWORD));
  });

  it('ends every session of the user when the password is reset', async () => {
    const laptop = await login('alice');
    const phone = await login('alice');
    const other = await login('bob');
    await nextSecond();

    await resetPassword(await forgotPassword('alice')).expect(204);

    await expectEnded(laptop);
    await expectEnded(phone);
    await expectActive(other);
    await expectActive(await login('alice', NEW_PASSWORD));
  });

  it('rejects an auth code issued before the password change', async () => {
    const laptop = await login('alice');
    const unusedCode = await loginCode('alice');
    const otherCode = await loginCode('bob');
    await nextSecond();

    await changePassword(laptop).expect(200);

    const {body} = await exchange(unusedCode).expect(401);
    expect(body.error.message).to.equal(AuthenticateErrorKeys.TokenRevoked);
    await exchange(otherCode).expect(200);
  });

  it('ends the sessions when the reset link cannot be revoked', async () => {
    const laptop = await login('alice');
    await nextSecond();
    const token = await forgotPassword('alice');
    const set = sinon
      .stub(RevokedTokenRepository.prototype, 'set')
      .rejects(new Error('cache is down'));

    await resetPassword(token).expect(500);
    set.restore();

    await expectEnded(laptop);
    await expectActive(await login('alice', NEW_PASSWORD));
  });

  it('keeps the sessions when the old password is wrong', async () => {
    const laptop = await login('alice');
    const phone = await login('alice');
    await nextSecond();

    await changePassword(laptop, {oldPassword: 'wrong'}).expect(401);

    await expectActive(laptop);
    await expectActive(phone);
  });

  it('calls a custom handler in place of the default one', async () => {
    const usernames: string[] = [];
    app.bind(AuthServiceBindings.PasswordChangeHandler).to(user => {
      usernames.push(user.username);
      return Promise.resolve();
    });
    const laptop = await login('alice');
    const phone = await login('alice');
    await nextSecond();

    await changePassword(laptop).expect(200);

    expect(usernames).to.deepEqual(['alice']);
    await expectActive(phone);
  });

  async function login(
    username: string,
    password = OLD_PASSWORD,
  ): Promise<Session> {
    const code = await loginCode(username, password);
    const {body} = await exchange(code).expect(200);
    return body;
  }

  async function loginCode(
    username: string,
    password = OLD_PASSWORD,
  ): Promise<string> {
    const {body} = await client
      .post('/auth/login')
      .send({...CLIENT, username, password})
      .expect(200);
    return body.code;
  }

  const exchange = (code: string) =>
    client.post('/auth/token').send({clientId: 'web', code});

  /** Asks for a reset link and returns the token in it. */
  async function forgotPassword(username: string) {
    await client
      .post('/auth/forget-password')
      .send({...CLIENT, username})
      .expect(204);
    return (await app.get<TestHelperService>(TestHelperKey)).get('TOKEN');
  }

  const resetPassword = (token: unknown) =>
    client
      .patch('/auth/reset-password')
      .send({...CLIENT, token, password: NEW_PASSWORD});

  function changePassword(session: Session, body: object = {}) {
    return client
      .patch('/auth/change-password')
      .set('Authorization', `Bearer ${session.accessToken}`)
      .send({
        username: 'alice',
        password: NEW_PASSWORD,
        oldPassword: OLD_PASSWORD,
        refreshToken: session.refreshToken,
        ...body,
      });
  }

  const me = (session: Session) =>
    client
      .get('/auth/me')
      .set('Authorization', `Bearer ${session.accessToken}`);

  const refresh = (session: Session) =>
    client
      .post('/auth/token-refresh')
      .set('Authorization', `Bearer ${session.accessToken}`)
      .send({refreshToken: session.refreshToken});

  async function expectEnded(session: Session) {
    const {body} = await me(session).expect(401);
    expect(body.error.message.message).to.equal(
      AuthenticateErrorKeys.TokenRevoked,
    );
    await refresh(session).expect(401);
  }

  async function expectActive(session: Session) {
    await me(session).expect(200);
    await refresh(session).expect(200);
  }

  /** `iat` has second precision: a token of the same second stays valid. */
  const nextSecond = () =>
    new Promise(resolve => setTimeout(resolve, 1000 - (Date.now() % 1000)));

  async function givenUsers() {
    const roleRepo = await app.getRepository(RoleRepository);
    const userRepo = await app.getRepository(UserRepository);
    const userTenantRepo = await app.getRepository(UserTenantRepository);
    const authClientRepo = await app.getRepository(AuthClientRepository);
    await roleRepo.create({
      id: '1',
      name: 'others',
      roleType: RoleTypes.Others,
      tenantId: '200',
      permissions: ['ViewOwnUser'],
    });
    await authClientRepo.create({
      id: 1,
      clientId: CLIENT.client_id,
      clientSecret: CLIENT.client_secret,
      redirectUrl: 'http://localhost:4200/login/success',
      accessTokenExpiration: 900,
      refreshTokenExpiration: 86400,
      authCodeExpiration: 180,
      secret: 'poiuytrewq',
    });
    for (const [id, username] of [
      ['1', 'alice'],
      ['2', 'bob'],
    ]) {
      await userRepo.create({
        id,
        firstName: username,
        lastName: 'test',
        username,
        email: `${username}@example.com`,
        authClientIds: '{1}',
        defaultTenantId: '200',
      });
      await userTenantRepo.create({userId: id, tenantId: '200', roleId: '1'});
    }
  }
});
