import { Field, InputType } from '@nestjs/graphql';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

@InputType()
export class RegisterInput {
  @Field(() => String)
  @IsString({ message: 'Name should be a string' })
  @IsNotEmpty({ message: "You didn't define your name" })
  @MaxLength(50, { message: 'Name max length: 50 symbols' })
  @MinLength(1, { message: 'Name min length: 1 symbol' })
  name: string;

  @Field(() => String)
  @IsString({ message: 'Email should be a string' })
  @IsNotEmpty({ message: "You didn't define email" })
  @IsEmail({}, { message: 'Incorrect email format' })
  mail: string;

  @Field(() => String)
  @IsString({ message: 'Password should be a string' })
  @IsNotEmpty({ message: 'Enter password' })
  @MaxLength(12, { message: 'Password max length: 12 symbols' })
  @MinLength(6, { message: 'Password min length: 6 symbol' })
  pass: string;
}
