import { DynamicModule, } from "@nestjs/common";

export class ConfigModule {

    static  register ({ options}: { options: Record<string, any> } ): DynamicModule {


        return {
            module: ConfigModule,
            providers:[
                {

                    provide: 'CONFIG_OPTIONS',
                    useValue:options
                    
                }
            ]
        }
    }
}