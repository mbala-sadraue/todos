import{ registerAs } from '@nestjs/config'
import { JwfConfigINterface } from 'src/auth/interface/jwt.interface'


export const jwtConfig  = registerAs(
    'JWT_MODULE_CONFIG',
    ( ) : JwfConfigINterface => ({
        secret:process.env.JWT_SECRET || 'd',
        access:{

            signOptions:{
                expiresIn:(process.env.JWT_ACCESS_EXPIRES || '1h') as any,
            }
        },
        refresh:{
            signOptions:{
                expiresIn: (process.env.JWT_REFRESH_EXPIRES || '1d') as any,
            }
        }
    })
)