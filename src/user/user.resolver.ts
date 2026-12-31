import { Query, Resolver } from '@nestjs/graphql';
import { UserService } from './user.service.js';
import { UserModel } from './model/user.model.js';
import { Authorization } from '../auth/decorators/authorization.decorator.js';
import { Authorized } from '../auth/decorators/authorized.decorator.js';
import { Role, type User } from '../generated/prisma/client.js';

@Resolver()
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @Authorization()
  @Query(() => UserModel, {
    description: 'Available only for authorized users. Bearer token is needed',
  })
  getUser(@Authorized() user: User) {
    return user;
  }

  @Authorization(Role.ADMIN)
  @Query(() => [UserModel], {
    description: 'Available only for ADMIN. Bearer token is needed',
  })
  async getUsers() {
    return await this.userService.findAll();
  }
}
