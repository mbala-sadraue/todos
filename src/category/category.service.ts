import { Injectable, Inject } from "@nestjs/common";
import { CategoryDto } from "src/dto/category";
import { Repository } from "typeorm";
import { Category } from "./entity/category.entity";
// import { CATEGORY_REPOSITORY } from "./category.module";

@Injectable({})

export class CategoryService {

    constructor(@Inject("CATEGORY_REPOSITORY") private _categoryRepository: Repository<Category>) { }




    public find(){

        return this._categoryRepository.find();
    }



    // public getCategories(): any {
    //     return this._categoryRepository.find();
    // }

    // public async createCategory({ data }: { data: any }): Promise<any> {

    //     const category = this._categoryRepository.create(data)
    //     const createCategory = await this._categoryRepository.save(category)

    //     return createCategory;
    // }


 


}