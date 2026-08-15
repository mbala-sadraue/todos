import { NestMiddleware } from "@nestjs/common";
import { NextFunction } from "express";


export class LoggerMiddleware implements NestMiddleware {

    use(request: Request, response: Response, next: NextFunction) {
        console.log("logger -  middleware ", request.url)
        next()
    }

}

