
import { Exclude, Expose } from 'class-transformer';import { IsArray, IsBoolean, IsString, } from "class-validator";
import { UserInterface } from "../interface/user.interface";

export class CreateUserDto implements Partial<UserInterface> {

    @IsString()
    firstName!: string;

    @IsString()
    lastName!: string;

    @IsString()
    email!: string;

    @IsBoolean()
    emailVerify!: boolean;

    @IsArray()
    role!: string[];
  
    

    @Exclude()
    @IsString()
    password!:string


    // Oculta o campo 'salt' na conversão do DTO
    // @Exclude()
    // salt: string;

    constructor(partial: Partial<UserInterface>) {
        Object.assign(this, partial);
    }

}
