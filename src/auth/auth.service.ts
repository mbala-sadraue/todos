import { Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';

@Injectable()
export class AuthService {


    constructor(private _userService : UserService){}

    validateUserPasseord (username:string, passport:string): Boolean{

        return true;
    }
}
