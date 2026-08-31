import { Request, Controller, Post, UseGuards } from "@nestjs/common";
import { AuthLocalGuard } from "./auth-local.guard";

@Controller('auth')
export class AuthController {
  @UseGuards(AuthLocalGuard)
    @Post('signIn')
   async login(@Request() req:any) {
    return req.user;
  }

}