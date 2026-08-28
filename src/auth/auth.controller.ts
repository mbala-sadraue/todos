import { Controller, Post, UseGuards } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";

@Controller('auth')
export class AuthController {
    @UseGuards(AuthGuard('local'))
    @Post('signIn')
    signIn(){
        return '';
    }

}