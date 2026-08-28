import { AuthInterface } from "../interface/auth.interface";

export class AuthDto implements AuthInterface{
    accessToken!: string;
    refreshToken!: string;


}