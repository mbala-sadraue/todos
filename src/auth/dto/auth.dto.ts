import { AuthInterface } from "../interface/auth.interface";

export class AuthResponseDto implements AuthInterface{

    constructor(accessToken:string,refreshToken:string){
        this.accessToken = accessToken;
        this.refreshToken = refreshToken
    }
    accessToken!: string;
    refreshToken!: string;


}