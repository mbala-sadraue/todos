import { Request, Controller, Post, UseGuards } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";

@Controller('auth')
export class AuthController {
    @UseGuards(AuthGuard('local'))
    @Post('signIn')
    signIn(@Request() req: Request){
        return {
            user: 'user mais user'
        };
    }

}