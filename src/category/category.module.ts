import { Module } from '@nestjs/common';
import { CategoryController } from './category.controller';
import { CategoryService } from './category.service';

const categoryServiceProvider = {
    provide: CategoryService,
    useClass: CategoryService
}
const CATEGORY_REPOSITORY = Symbol('CATEGORY_REPOSITORY')
@Module({

    imports: [

    ],
    controllers: [
        CategoryController
    ],
    providers: [
        // CategoryService,
        categoryServiceProvider,
        {
            provide: CATEGORY_REPOSITORY,
            useValue: 'CATEGORY_REPOSITORY'
        }, {
            provide: 'connection',
            useValue: {
                'database': 'test',
                url: 'localhost',
                port: 3306,
                root: 'root',
                password: 'password'
            }
        },
        {
            provide: 'ASYNC_CONNECTION',
            useFactory: async () =>{
                return {}
            }
        }
    ]

})

export class CategoryModule { }