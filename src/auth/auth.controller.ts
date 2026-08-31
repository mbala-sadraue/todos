import { Request, Controller, Post, UseGuards } from "@nestjs/common";
import { AuthLocalGuard } from "./auth-local.guard";
import { UserAuth } from "./decorator/auth-user.decorator";
import { UserResponseDto } from "src/user/dto/user.repository.dto";

@Controller('auth')
export class AuthController {
  @UseGuards(AuthLocalGuard)
    @Post('signIn')
   async login(@UserAuth() user: UserResponseDto) {
    return true;
  }

}