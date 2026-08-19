import { IsArray, IsBoolean, IsString, } from "class-validator";
import { UserInterface } from "../interface/user.interface";

export class CreateUserDto  implements Partial<UserInterface>{
    
    @IsString()
    firstName!: string;

    @IsString()
    lastName!: string;
    
    @IsString()
    email!:string;
    
    @IsBoolean()
    emailVerify!: boolean;

    @IsArray()
    role!: string[];

}
