import { PassportStrategy } from "@nestjs/passport";
// import { Strategy } from "passport-local";
import { ExtractJwt, Strategy } from 'passport-jwt';
import { JwtPayload } from "./interface/jwt.interface";
import { UserService } from "src/user/user.service";
import { Injectable } from "@nestjs/common";


@Injectable()
export class JwtStrategy  extends PassportStrategy(Strategy){

    constructor(private _userService: UserService){
        super({
        jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
        secretOrKey:'scret'
        
        })
    }

    async validate(payload: JwtPayload) {

        console.log("pay load ",payload )

        
        const user =  await this._userService.findOne(payload.sub);

        if(!user) return null;

        return user;
    }


}

