import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { UserResponseDto } from 'src/user/dto/user.repository.dto';
import { UserService } from 'src/user/user.service';

@Injectable()
export class AuthService {


    constructor(private _userService: UserService) { }

    async validateUserPassword(username: string, password: string): Promise<UserResponseDto> {

        const user = await this._userService.validateUserPassword(username, password)

        if (!user) throw new HttpException('username or password not exists', HttpStatus.NOT_FOUND)

        return user;
    }
}
