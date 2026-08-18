import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { Observable } from "rxjs";
import { Roles } from "src/role/roles.decorator";


@Injectable()
export class RoleGuard implements CanActivate{

    constructor( private  refletor: Reflector ){}

    
    canActivate( context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
         
        const roles = this.refletor.get(Roles, context.getHandler());

        

        if(!roles){

            return true;
        }
        console.log('roles', roles)
        
        const request = context.switchToHttp().getRequest();
        return this.matchRoles(roles, ['admin','user'])
    }

    matchRoles(roles: string[], userRoles?: string[]): boolean{
        // return true;
        return roles.some( role => userRoles?.includes(role))
    }

}