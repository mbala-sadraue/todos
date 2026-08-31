import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { jwtConfig } from 'src/config/jwt.config';
import { UserResponseDto } from 'src/user/dto/user.repository.dto';
import { UserService } from 'src/user/user.service';
import { AuthResponseDto } from './dto/auth.dto';
import { JwtPayload } from './interface/jwt.interface';

@Injectable()
export class AuthService {


    constructor(
        private _userService: UserService,
        private _jwtSevice: JwtService,
        @Inject(jwtConfig.KEY) 
        private _config: ConfigType<typeof jwtConfig>
    ) { }

    async validateUserPassword(username: string, password: string): Promise<UserResponseDto> {

        const user = await this._userService.validateUserPassword(username, password)

        if (!user) throw new HttpException('username or password not exists', HttpStatus.NOT_FOUND)

        return user;
    }


    async jwtSign (user: UserResponseDto): Promise<AuthResponseDto> {

        const accessConfig = this._config.access;
        const refreshConfig = this._config.refresh;

        const payload: JwtPayload = {sub: user.id}

        const accessToken =  await this._jwtSevice.sign(
            payload,
            accessConfig?.signOptions
        )

         const refreshToken =  await this._jwtSevice.sign(
            payload,
            refreshConfig?.signOptions
        )

        return  new AuthResponseDto(accessToken,refreshToken)

    }
}
