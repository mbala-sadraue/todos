import { UserRoleDto } from "src/user-role/dto/user-role.dto";
import { UserRole } from "src/user-role/entities/user-role.entity";

export abstract class UserInterface {

    id!: string;

    firstName!: string;

    lastName!: string;

    email!: string;

    emailVerify!: boolean;

    salt!:string;

    userRoles!: UserRoleDto[];
    

}