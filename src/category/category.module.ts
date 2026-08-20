import { Module } from '@nestjs/common';
import { CategoryController } from './category.controller';
import { CategoryService } from './category.service';
import { DataSource } from 'typeorm';
import { Category } from './entity/category.entity';

// export const CATEGORY_REPOSITORY = Symbol('CATEGORY_REPOSITORY')
@Module({

    imports: [

    ],
    controllers: [
        CategoryController
    ],
    providers: [
        {
            provide:"CATEGORY_REPOSITORY",
            useFactory: async (dataSource:DataSource) => dataSource.getRepository(Category),
                 inject:['DATA_SOURCE']

        },
        CategoryService
    ]

})

export class CategoryModule { }