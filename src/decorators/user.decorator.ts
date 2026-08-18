import { createParamDecorator, ExecutionContext } from "@nestjs/common";

export const User = createParamDecorator(
    (data: string, context: ExecutionContext) => {

        const user:any = {
            id: 101,
            firstName: "Alan",
            lastName: "Turing",
            email: "alan@email.com",
            roles: ["admin"]

        }
        const request = context.switchToHttp().getRequest()

        return data ? user?.[data] : user;
    }
)