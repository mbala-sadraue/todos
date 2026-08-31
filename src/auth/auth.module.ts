import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { AuthLocalStrategy } from './auth-local.strategy';
import { UserModule } from 'src/user/user.module';
import { JwtStrategy } from './jwt.strategy';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigType } from '@nestjs/config';
import { jwtConfig } from 'src/config/jwt.config';

@Module({
  imports: [
    UserModule,
    PassportModule,
    JwtModule.registerAsync(
      {
        inject:[jwtConfig.KEY],
        useFactory: async (config: ConfigType<typeof jwtConfig> ) => config
      }
    )
    
  ],
  controllers: [AuthController],
  providers: [AuthService, AuthLocalStrategy,JwtStrategy]
})
export class AuthModule { }
