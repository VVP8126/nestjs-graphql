import { applyDecorators, UseGuards } from '@nestjs/common';
import { JwtGuard } from '../guards/jwt.guard.js';
import { Role } from '../../generated/prisma/enums.js';
import { Roles } from './roles.decorator.js';
import { RolesGuard } from '../guards/role.guard.js';

export function Authorization(...roles: Role[]) {
  if (roles.length > 0) {
    return applyDecorators(Roles(...roles), UseGuards(JwtGuard, RolesGuard));
  }
  return applyDecorators(UseGuards(JwtGuard));
}
