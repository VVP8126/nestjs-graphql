import { Field, ObjectType, ID, registerEnumType } from '@nestjs/graphql';
import { User, Role } from '../../generated/prisma/client.js';

registerEnumType(Role, { name: 'Role' });

@ObjectType({
  description: 'Model of User',
  isAbstract: false,
})
export class UserModel implements User {
  @Field(() => ID, { description: 'ID of the User in a DB' })
  id: string;

  @Field(() => String, {
    description: 'User email (use valid notation)',
    nullable: false,
    defaultValue: 'mail@mail.com',
  })
  email: string;

  @Field(() => String, {
    description: 'User name',
    nullable: false,
    defaultValue: 'Some Name',
  })
  name: string;

  @Field(() => String, {
    description: 'User password',
    nullable: false,
    defaultValue: 'password',
  })
  password: string;

  @Field(() => Date)
  createdAt: Date;

  @Field(() => Date)
  updatedAt: Date;

  @Field(() => Role, {
    description: 'Role in system',
    nullable: true,
    defaultValue: 'USER',
  })
  role: Role;
}
