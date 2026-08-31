import { PassportStrategy } from "@nestjs/passport";
// import { Strategy } from "passport-local";
import { ExtractJwt, Strategy } from 'passport-jwt';
import { JwtPayload } from "./interface/jwt.interface";

export class JwtStrategy  extends PassportStrategy(Strategy){

    constructor(){
        super({
        jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
        secretOrKey:'scret'
        
        })
    }

    async validate(payload: JwtPayload) {
        
    }


}

