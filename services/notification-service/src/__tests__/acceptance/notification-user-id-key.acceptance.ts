// Copyright (c) 2023 Sourcefuse Technologies
//
// This software is released under the MIT License.
// https://opensource.org/licenses/MIT
import {Client, expect} from '@loopback/testlab';
import * as jwt from 'jsonwebtoken';
import {NotifServiceBindings} from '../../keys';
import {NotificationUserRepository} from '../../repositories';
import {INotifServiceConfig} from '../../types';
import {NotificationApplication} from '../application';
import {setUpApplication} from './helper';

const basePath = '/notification-users';
const USER_ID = 'user-1';
const USER_TENANT_ID = 'user-tenant-1';
const OTHER_ID = 'other';

type Method = keyof Pick<Client, 'get' | 'post' | 'patch' | 'delete'>;

describe('Notification User Controller: notificationUserIdKey', () => {
  let app: NotificationApplication;
  let client: Client;
  let repo: NotificationUserRepository;
  const token = givenToken({id: USER_ID, userTenantId: USER_TENANT_ID});

  beforeEach(async () => {
    ({app, client} = await setUpApplication());
    repo = await app.getRepository(NotificationUserRepository);
  });
  afterEach(async () => {
    await repo.deleteAllHard();
    await app.stop();
  });

  const configs: [string, INotifServiceConfig | undefined, string, string][] = [
    ['without a config', undefined, USER_ID, USER_TENANT_ID],
    [
      'without the key in the config',
      {useCustomSequence: false},
      USER_ID,
      USER_TENANT_ID,
    ],
    [
      'with userTenantId',
      {useCustomSequence: false, notificationUserIdKey: 'userTenantId'},
      USER_TENANT_ID,
      USER_ID,
    ],
  ];

  for (const [name, config, ownId, foreignId] of configs) {
    describe(name, () => {
      beforeEach(() => givenConfig(config));

      it(`finds a notification sent to ${ownId}`, async () => {
        await send('post', '/notifications')
          .send({
            subject: 'subject',
            body: 'body',
            type: 0,
            receiver: {to: [{type: 0, id: ownId}]},
          })
          .expect(200);

        const {body} = await send('get', basePath).expect(200);

        expect(userIds(body)).to.deepEqual([ownId]);
        await send('get', `${basePath}/${body[0].id}`).expect(200);
      });

      it('lists, counts and changes only own notifications', async () => {
        await givenNotificationUsers(ownId, foreignId, OTHER_ID);

        const list = await send('get', basePath).expect(200);
        expect(userIds(list.body)).to.deepEqual([ownId]);
        const count = await send('get', `${basePath}/count`).expect(200);
        expect(count.body.count).to.equal(1);

        await send('patch', basePath).send({isRead: true}).expect(200);
        expect(userIds(await repo.find({where: {isRead: true}}))).to.deepEqual([
          ownId,
        ]);

        await send('delete', `${basePath}/hard`).expect(200);
        expect(userIds(await repo.find())).to.deepEqual(
          [foreignId, OTHER_ID].sort((a, b) => a.localeCompare(b)),
        );
      });

      it('rejects access by id to the notification of another id', async () => {
        const [own, foreign] = await givenNotificationUsers(ownId, foreignId);

        await send('get', `${basePath}/${foreign.id}`).expect(403);
        await send('delete', `${basePath}/${foreign.id}`).expect(403);
        await send('delete', `${basePath}/${own.id}`).expect(204);
      });

      it('creates notification users only for the own id', async () => {
        const body = (userId: string) => ({userId, notificationId: 'n'});

        await send('post', basePath).send(body(ownId)).expect(200);
        await send('post', basePath).send(body(foreignId)).expect(403);
        await send('post', `${basePath}/bulk`)
          .send([body(ownId)])
          .expect(200);
        await send('post', `${basePath}/bulk`)
          .send([body(ownId), body(foreignId)])
          .expect(403);
      });
    });
  }

  const invalidIds: [string, unknown][] = [
    ['no', undefined],
    ['an empty', ''],
    ['an object as', {neq: 'nobody'}],
  ];

  for (const [name, userTenantId] of invalidIds) {
    it(`rejects a token with ${name} configured id`, async () => {
      givenConfig({
        useCustomSequence: false,
        notificationUserIdKey: 'userTenantId',
      });
      const [{id}] = await givenNotificationUsers(USER_ID, OTHER_ID);
      const invalid = givenToken({id: USER_ID, userTenantId});

      await send('get', basePath, invalid).expect(403);
      await send('get', `${basePath}/count`, invalid).expect(403);
      await send('patch', basePath, invalid).send({isRead: true}).expect(403);
      await send('delete', basePath, invalid).expect(403);
      await send('delete', `${basePath}/hard`, invalid).expect(403);
      await send('get', `${basePath}/${id}`, invalid).expect(403);
      await send('get', `${basePath}/absent`, invalid).expect(403);

      const unchanged = await repo.find({where: {isRead: false}});
      expect(userIds(unchanged)).to.deepEqual([OTHER_ID, USER_ID]);
    });
  }

  function givenConfig(config?: INotifServiceConfig) {
    if (config) {
      app.bind(NotifServiceBindings.Config).to(config);
    }
  }

  function givenNotificationUsers(...ids: string[]) {
    return repo.createAll(
      ids.map(userId => ({userId, notificationId: 'n', isRead: false})),
    );
  }

  function send(method: Method, path: string, bearer = token) {
    return client[method](path).set('authorization', `Bearer ${bearer}`);
  }
});

function userIds(users: {userId: string}[]) {
  return users.map(u => u.userId).sort((a, b) => a.localeCompare(b));
}

function givenToken(user: {id: string; userTenantId?: unknown}) {
  return jwt.sign(
    {
      ...user,
      username: 'test_user',
      permissions: [
        'ViewNotification',
        'CreateNotification',
        'UpdateNotification',
        'DeleteNotification',
      ],
    },
    process.env.JWT_SECRET ?? 'kdskssdkdfs',
    {expiresIn: 180000, issuer: 'sf'},
  );
}
