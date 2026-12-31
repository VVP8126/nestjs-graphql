import { Args, Context, Mutation, Query, Resolver } from '@nestjs/graphql';
import { AuthService } from './auth.service.js';
import type { GqlContent } from '../common/interfaces/gql-context.interface.js';
import { AuthModel } from './models/auth.model.js';
import { RegisterInput } from './inputs/register.input.js';
import { LoginInput } from './inputs/login.input.js';

@Resolver()
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Query(() => String)
  test(@Context() context: GqlContent) {
    console.log(context.req);
    return 'Request logged !';
  }

  // To run mutations using  http://localhost:3000/graphql
  // add setting "qraphiql:credentials" with value: "include"
  // in Local Storage via <Cntr>+<Shift>+<i>

  @Mutation(() => AuthModel)
  async register(
    @Context() context: GqlContent,
    @Args('data') input: RegisterInput,
  ) {
    return this.authService.register(context.res, input);
  }

  @Mutation(() => AuthModel)
  async login(@Context() context: GqlContent, @Args('data') input: LoginInput) {
    return this.authService.login(context.res, input);
  }

  @Mutation(() => AuthModel)
  async refresh(@Context() context: GqlContent) {
    return this.authService.refresh(context.req, context.res);
  }

  @Mutation(() => Boolean)
  async logout(@Context() context: GqlContent) {
    return this.authService.logout(context.res);
  }
}
