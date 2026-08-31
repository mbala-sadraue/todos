import {  Controller, Post, UseGuards } from "@nestjs/common";
import { AuthLocalGuard } from "./auth-local.guard";
import { UserAuth } from "./decorator/auth-user.decorator";
import { UserResponseDto } from "src/user/dto/user.repository.dto";
import { AuthService } from "./auth.service";

@Controller('auth')
export class AuthController {

  constructor(private _authService: AuthService){}
  @UseGuards(AuthLocalGuard)
    @Post('signIn')
   async login(@UserAuth() user: UserResponseDto) {
    return this._authService.jwtSign(user);
  }

}