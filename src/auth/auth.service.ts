import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';

@Injectable()
export class AuthService {


    constructor(private _userService: UserService) { }

    async validateUserPassword(username: string, password: string): Promise<boolean> {

        const user = await this._userService.validateUserPassword(username, password)

        if (!user) throw new HttpException('username or password not exists', HttpStatus.NOT_FOUND)

        return true;
    }
}
