import { CanActivate, ExecutionContext } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { Observable } from "rxjs";
import { ROLES_KEY } from "../decorator/role.decorator";
import { RoleEnum } from "../enum/role.enum";

export class RoleGuard  implements CanActivate {


    constructor(private _reflector: Reflector ) {}    


    canActivate(context: ExecutionContext):boolean | Promise<boolean> | Observable<boolean> {

        const requestRole = this._reflector.getAllAndOverride<RoleEnum[]>(
            ROLES_KEY,
            [context.getHandler(), context.getClass()]
        )
        return true;
    }
    
}
