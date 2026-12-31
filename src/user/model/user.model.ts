import { Field, ObjectType, ID, registerEnumType } from '@nestjs/graphql';
import { User, Role } from '../../generated/prisma/client.js';

registerEnumType(Role, { name: 'Role' });

@ObjectType()
export class UserModel implements User {
  @Field(() => ID)
  id: string;

  @Field(() => String)
  email: string;

  @Field(() => String)
  name: string;

  @Field(() => String)
  password: string;

  @Field(() => Date)
  createdAt: Date;

  @Field(() => Date)
  updatedAt: Date;

  @Field(() => Role)
  role: Role;
}
