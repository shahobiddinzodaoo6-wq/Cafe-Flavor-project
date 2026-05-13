import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UserRole } from '@prisma/client';

export interface JwtPayload {
  sub: number;
  phone: string;
  role: UserRole;
}

export interface RequestUser {
  id: number;
  phone: string;
  role: UserRole;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET ?? 'flavor-secret-key',
    });
  }

  validate(payload: JwtPayload): RequestUser {
    return { id: payload.sub, phone: payload.phone, role: payload.role };
  }
}
