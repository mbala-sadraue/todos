import { IsString } from "class-validator";
import { UserRoleInterface } from "../interface/user.interface";

export class CreateUserRoleDto implements Partial<UserRoleInterface>{

    @IsString()
    userId!: string;

    @IsString()
    roleId!: string;
}
