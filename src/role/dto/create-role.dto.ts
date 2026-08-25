import { IsString } from "class-validator";
import { RoleInterface } from "../interface/role.interface";

export class CreateRoleDto implements Partial<RoleInterface>{

    @IsString()
    name!: string;
}
