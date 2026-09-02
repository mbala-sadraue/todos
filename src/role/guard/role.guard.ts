import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { Observable } from "rxjs";
import { Roles,  } from "../decorator/role.decorator";


@Injectable()
export class RoleGuard implements CanActivate {


    constructor(private _reflector: Reflector) { }


    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {

        const requestRole = this._reflector.getAllAndOverride(Roles,[
            context.getHandler(), 
            context.getClass()
            ])
        return true;
    }

}
