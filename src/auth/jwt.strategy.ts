import { PassportStrategy } from "@nestjs/passport";
// import { Strategy } from "passport-local";
import { ExtractJwt, Strategy } from 'passport-jwt';
import { JwtPayload } from "./interface/jwt.interface";
import { UserService } from "src/user/user.service";
import { Inject, Injectable } from "@nestjs/common";
import { jwtConfig } from "src/config/jwt.config";
import type { ConfigType } from "@nestjs/config";


@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {

    constructor(
        private _userService: UserService,
        @Inject(jwtConfig.KEY)
        private _config: ConfigType<typeof jwtConfig>

    ) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: _config.secret

        })
    }

    async validate(payload: JwtPayload) {

        console.log("pay load ", payload)


        const user = await this._userService.findOne(payload.sub);

        if (!user) return null;

        return user;
    }


}

