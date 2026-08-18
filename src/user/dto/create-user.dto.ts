import { IsArray, IsBoolean, IsString, } from "class-validator";

export class CreateUserDto {
    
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
