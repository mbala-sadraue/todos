import { Reflector } from "@nestjs/core";
import { RoleEnum } from "../enum/role.enum";

export const ROLES_KEY = 'roles';
export const Roles = Reflector.createDecorator<RoleEnum[]>() 