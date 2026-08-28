import { Injectable } from '@nestjs/common'
import {  PassportStrategy}  from '@nestjs/passport'
import {Strategy} from 'passport-local'



@Injectable()
export class AuthLocalStrategy  extends  PassportStrategy(Strategy){
    constructor(){
        super()
    }
    validate(username:string, password:string): unknown {
        return true;
    }


}
