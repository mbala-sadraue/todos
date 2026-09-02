import { IsString } from "class-validator";
import { UserRoleInterface } from "../interface/user.interface";
import { RoleResponseDto } from "src/role/dto/role.repository.dto";

export class UserRoleDto implements UserRoleInterface {

    @IsString()
    id!: string;


    @IsString()
    userId!: string;

    @IsString()
    roleId!: string;

    role!: RoleResponseDto;

 }