// Copyright (c) 2023 Sourcefuse Technologies
//
// This software is released under the MIT License.
// https://opensource.org/licenses/MIT
import {inject} from '@loopback/core';
import {
  Count,
  CountSchema,
  Filter,
  FilterBuilder,
  Where,
  WhereBuilder,
  repository,
} from '@loopback/repository';
import {
  HttpErrors,
  del,
  get,
  getFilterSchemaFor,
  getWhereSchemaFor,
  param,
  patch,
  post,
  put,
  requestBody,
} from '@loopback/rest';
import {
  CONTENT_TYPE,
  getModelSchemaRefSF,
  IAuthUserWithPermissions,
  OPERATION_SECURITY_SPEC,
  STATUS_CODE,
} from '@sourceloop/core';
import {
  AuthenticationBindings,
  STRATEGY,
  authenticate,
} from 'loopback4-authentication';
import {AuthorizeErrorKeys, authorize} from 'loopback4-authorization';
import {PermissionKey} from '../enums/permission-key.enum';
import {NotifServiceBindings} from '../keys';
import {NotificationUser} from '../models';
import {NotificationUserRepository} from '../repositories';
import {INotifServiceConfig} from '../types';
const basePath = '/notification-users';

export class NotificationUserController {
  constructor(
    @repository(NotificationUserRepository)
    public notificationUserRepository: NotificationUserRepository,
    @inject(NotifServiceBindings.Config, {optional: true})
    private readonly notifConfig?: INotifServiceConfig | null,
  ) {}

  @authenticate(STRATEGY.BEARER)
  @authorize({
    permissions: [
      PermissionKey.ViewNotification,
      PermissionKey.ViewNotificationNum,
    ],
  })
  @post(basePath, {
    security: OPERATION_SECURITY_SPEC,
    responses: {
      [STATUS_CODE.OK]: {
        description: 'NotificationUser model instance',
        content: {
          [CONTENT_TYPE.JSON]: {schema: getModelSchemaRefSF(NotificationUser)},
        },
      },
    },
  })
  async create(
    @requestBody({
      content: {
        [CONTENT_TYPE.JSON]: {
          schema: getModelSchemaRefSF(NotificationUser, {
            title: 'NewNotificationUser',
            exclude: ['id'],
          }),
        },
      },
    })
    notificationUser: Omit<NotificationUser, 'id'>,
    @inject(AuthenticationBindings.CURRENT_USER)
    currentUser: IAuthUserWithPermissions,
  ): Promise<NotificationUser> {
    if (this._getUserId(currentUser) !== notificationUser.userId) {
      throw new HttpErrors.Forbidden(AuthorizeErrorKeys.NotAllowedAccess);
    }
    return this.notificationUserRepository.create(notificationUser);
  }

  @authenticate(STRATEGY.BEARER, {
    passReqToCallback: true,
  })
  @authorize({
    permissions: [
      PermissionKey.ViewNotification,
      PermissionKey.ViewNotificationNum,
    ],
  })
  @post(`${basePath}/bulk`, {
    security: OPERATION_SECURITY_SPEC,
    responses: {
      [STATUS_CODE.OK]: {
        description: 'Notification User model instance',
        content: {
          [CONTENT_TYPE.JSON]: {schema: getModelSchemaRefSF(NotificationUser)},
        },
      },
    },
  })
  async createAll(
    @requestBody({
      content: {
        [CONTENT_TYPE.JSON]: {
          schema: {
            type: 'array',
            items: getModelSchemaRefSF(NotificationUser, {
              title: 'NewNotificationUser',
              exclude: ['id'],
            }),
          },
        },
      },
    })
    notificationUsers: Omit<NotificationUser, 'id'>[],
    @inject(AuthenticationBindings.CURRENT_USER)
    currentUser: IAuthUserWithPermissions,
  ): Promise<NotificationUser[]> {
    const userId = this._getUserId(currentUser);
    const invalidFound = notificationUsers.some(
      notificationUser => userId !== notificationUser.userId,
    );
    if (invalidFound) {
      throw new HttpErrors.Forbidden(AuthorizeErrorKeys.NotAllowedAccess);
    }
    return this.notificationUserRepository.createAll(notificationUsers);
  }

  @authenticate(STRATEGY.BEARER, {
    passReqToCallback: true,
  })
  @authorize({
    permissions: [
      PermissionKey.ViewNotification,
      PermissionKey.ViewNotificationNum,
    ],
  })
  @get(`${basePath}/count`, {
    security: OPERATION_SECURITY_SPEC,
    responses: {
      [STATUS_CODE.OK]: {
        description: 'NotificationUser model count',
        content: {[CONTENT_TYPE.JSON]: {schema: CountSchema}},
      },
    },
  })
  async count(
    @inject(AuthenticationBindings.CURRENT_USER)
    currentUser: IAuthUserWithPermissions,
    @param.query.object('where', getWhereSchemaFor(NotificationUser))
    where?: Where<NotificationUser>,
  ): Promise<Count> {
    return this.notificationUserRepository.count(
      this._createWhereBuilder(currentUser, where).build(),
    );
  }

  @authenticate(STRATEGY.BEARER, {
    passReqToCallback: true,
  })
  @authorize({
    permissions: [
      PermissionKey.ViewNotification,
      PermissionKey.ViewNotificationNum,
    ],
  })
  @get(basePath, {
    security: OPERATION_SECURITY_SPEC,
    responses: {
      [STATUS_CODE.OK]: {
        description: 'Array of NotificationUser model instances',
        content: {
          [CONTENT_TYPE.JSON]: {
            schema: {
              type: 'array',
              items: getModelSchemaRefSF(NotificationUser),
            },
          },
        },
      },
    },
  })
  async find(
    @inject(AuthenticationBindings.CURRENT_USER)
    currentUser: IAuthUserWithPermissions,
    @param.query.object('filter', getFilterSchemaFor(NotificationUser))
    filter?: Filter<NotificationUser>,
  ): Promise<NotificationUser[]> {
    return this.notificationUserRepository.find(
      this._createFilterBuilder(currentUser, filter).build(),
    );
  }

  @authenticate(STRATEGY.BEARER, {
    passReqToCallback: true,
  })
  @authorize({
    permissions: [
      PermissionKey.ViewNotification,
      PermissionKey.ViewNotificationNum,
    ],
  })
  @patch(basePath, {
    security: OPERATION_SECURITY_SPEC,
    responses: {
      [STATUS_CODE.OK]: {
        description: 'NotificationUser PATCH success count',
        content: {[CONTENT_TYPE.JSON]: {schema: CountSchema}},
      },
    },
  })
  async updateAll(
    @requestBody({
      content: {
        [CONTENT_TYPE.JSON]: {
          schema: getModelSchemaRefSF(NotificationUser, {partial: true}),
        },
      },
    })
    notificationUser: NotificationUser,
    @inject(AuthenticationBindings.CURRENT_USER)
    currentUser: IAuthUserWithPermissions,
    @param.query.object('where', getWhereSchemaFor(NotificationUser))
    where?: Where<NotificationUser>,
  ): Promise<Count> {
    return this.notificationUserRepository.updateAll(
      notificationUser,
      this._createWhereBuilder(currentUser, where).build(),
    );
  }

  @authenticate(STRATEGY.BEARER, {
    passReqToCallback: true,
  })
  @authorize({
    permissions: [
      PermissionKey.ViewNotification,
      PermissionKey.ViewNotificationNum,
    ],
  })
  @get(`${basePath}/{id}`, {
    security: OPERATION_SECURITY_SPEC,
    responses: {
      [STATUS_CODE.OK]: {
        description: 'NotificationUser instance',
        content: {
          [CONTENT_TYPE.JSON]: {schema: getModelSchemaRefSF(NotificationUser)},
        },
      },
    },
  })
  async findById(
    @param.path.string('id') id: string,
    @inject(AuthenticationBindings.CURRENT_USER)
    currentUser: IAuthUserWithPermissions,
  ): Promise<NotificationUser> {
    return this._verifyOwned(id, currentUser);
  }

  @authenticate(STRATEGY.BEARER, {
    passReqToCallback: true,
  })
  @authorize({
    permissions: [
      PermissionKey.ViewNotification,
      PermissionKey.ViewNotificationNum,
    ],
  })
  @patch(`${basePath}/{id}`, {
    security: OPERATION_SECURITY_SPEC,
    responses: {
      [STATUS_CODE.NO_CONTENT]: {
        description: 'NotificationUser PATCH success',
      },
    },
  })
  async updateById(
    @param.path.string('id') id: string,
    @requestBody({
      content: {
        [CONTENT_TYPE.JSON]: {
          schema: getModelSchemaRefSF(NotificationUser, {partial: true}),
        },
      },
    })
    notificationUser: NotificationUser,
    @inject(AuthenticationBindings.CURRENT_USER)
    currentUser: IAuthUserWithPermissions,
  ): Promise<void> {
    await this._verifyOwned(id, currentUser);
    await this.notificationUserRepository.updateById(id, notificationUser);
  }

  @authenticate(STRATEGY.BEARER, {
    passReqToCallback: true,
  })
  @authorize({
    permissions: [
      PermissionKey.ViewNotification,
      PermissionKey.ViewNotificationNum,
    ],
  })
  @put(`${basePath}/{id}`, {
    security: OPERATION_SECURITY_SPEC,
    responses: {
      [STATUS_CODE.NO_CONTENT]: {
        description: 'NotificationUser PUT success',
      },
    },
  })
  async replaceById(
    @param.path.string('id') id: string,
    @requestBody() notificationUser: NotificationUser,
    @inject(AuthenticationBindings.CURRENT_USER)
    currentUser: IAuthUserWithPermissions,
  ): Promise<void> {
    await this._verifyOwned(id, currentUser);
    await this.notificationUserRepository.replaceById(id, notificationUser);
  }

  @authenticate(STRATEGY.BEARER, {
    passReqToCallback: true,
  })
  @authorize({
    permissions: [
      PermissionKey.DeleteNotification,
      PermissionKey.DeleteNotificationNum,
    ],
  })
  @del(`${basePath}/{id}`, {
    security: OPERATION_SECURITY_SPEC,
    responses: {
      [STATUS_CODE.NO_CONTENT]: {
        description: 'NotificationUser DELETE success',
      },
    },
  })
  async deleteById(
    @param.path.string('id') id: string,
    @inject(AuthenticationBindings.CURRENT_USER)
    currentUser: IAuthUserWithPermissions,
  ): Promise<void> {
    await this._verifyOwned(id, currentUser);
    await this.notificationUserRepository.deleteById(id);
  }

  @authenticate(STRATEGY.BEARER, {
    passReqToCallback: true,
  })
  @authorize({
    permissions: [
      PermissionKey.DeleteNotification,
      PermissionKey.DeleteNotificationNum,
    ],
  })
  @del(basePath, {
    security: OPERATION_SECURITY_SPEC,
    responses: {
      [STATUS_CODE.NO_CONTENT]: {
        description: 'Notification DELETE success',
      },
    },
  })
  async deleteAll(
    @inject(AuthenticationBindings.CURRENT_USER)
    currentUser: IAuthUserWithPermissions,
    @param.query.object('where', getWhereSchemaFor(NotificationUser))
    where?: Where<NotificationUser>,
  ): Promise<Count> {
    return this.notificationUserRepository.deleteAll(
      this._createWhereBuilder(currentUser, where).build(),
    );
  }

  @authenticate(STRATEGY.BEARER, {
    passReqToCallback: true,
  })
  @authorize({
    permissions: [
      PermissionKey.DeleteNotification,
      PermissionKey.DeleteNotificationNum,
    ],
  })
  @del(`${basePath}/hard`, {
    security: OPERATION_SECURITY_SPEC,
    responses: {
      [STATUS_CODE.NO_CONTENT]: {
        description: 'Notification DELETE success',
      },
    },
  })
  async deleteAllHard(
    @inject(AuthenticationBindings.CURRENT_USER)
    currentUser: IAuthUserWithPermissions,
    @param.query.object('where', getWhereSchemaFor(NotificationUser))
    where?: Where<NotificationUser>,
  ): Promise<Count> {
    return this.notificationUserRepository.deleteAllHard(
      this._createWhereBuilder(currentUser, where).build(),
    );
  }

  /**
   * Returns the id that notifications of the current user are saved with.
   * Anything but a non-empty string is rejected: a filter on an undefined
   * `userId` is ignored and would match the notifications of every user, and
   * an object would be read as a query condition.
   */
  private _getUserId(currentUser: IAuthUserWithPermissions): string {
    const userId = currentUser[this.notifConfig?.notificationUserIdKey ?? 'id'];
    if (typeof userId !== 'string' || !userId) {
      throw new HttpErrors.Forbidden(AuthorizeErrorKeys.NotAllowedAccess);
    }
    return userId;
  }

  private async _verifyOwned(
    id: string,
    currentUser: IAuthUserWithPermissions,
  ) {
    const userId = this._getUserId(currentUser);
    const notificationUser = await this.notificationUserRepository.findById(id);
    if (notificationUser.userId !== userId) {
      throw new HttpErrors.Forbidden(AuthorizeErrorKeys.NotAllowedAccess);
    }
    return notificationUser;
  }

  private _createWhereBuilder(
    currentUser: IAuthUserWithPermissions,
    where?: Where<NotificationUser>,
  ) {
    const whereBuilder = new WhereBuilder(where);
    whereBuilder.and([
      {
        userId: this._getUserId(currentUser),
      },
    ]);
    return whereBuilder;
  }

  private _createFilterBuilder(
    currentUser: IAuthUserWithPermissions,
    filter: Filter<NotificationUser> = {},
  ) {
    const filterBuilder = new FilterBuilder(filter);
    if (filter) {
      const whereBuilder = new WhereBuilder(filter.where);
      whereBuilder.and([
        {
          userId: this._getUserId(currentUser),
        },
      ]);
      filterBuilder.where(whereBuilder.build());
    }
    return filterBuilder;
  }
}
