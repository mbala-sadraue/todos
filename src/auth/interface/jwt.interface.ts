import { JwtModuleOptions } from '@nestjs/jwt'
export interface JwtPayload {
    sub: string;
}
export interface JwfConfigINterface {
    secret: string;
    access: JwtModuleOptions
    refresh: JwtModuleOptions
}