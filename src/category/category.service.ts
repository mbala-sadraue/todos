import { Injectable } from "@nestjs/common";
import { CategoryDto } from "src/dto/category";

@Injectable( {})

export class CategoryService{
    private  categories: CategoryDto[] = [
        {
            id: 1,
            name: 'Category 1'
        },
        {
            id: 2,
            name: 'Category 2'
        },
        {
            id: 3,
            name: 'Category 3'
        },
    
    
    ]



    public getCategories () : CategoryDto[]  {
        return this.categories;
    }

    public createCategory({ data}: {data: any}) : void{

        this.categories.push(data)
    }


    public getCategoryById(id : number) : CategoryDto | null {
        const category  = this.categories.find( (item )  => item.id == id)
        if(!category)
            return null;
        return category
    }


    public getCategoriesByQuery (query: string ) : string{
        return query;

    }


    public  deleteCategory (id:number): void {
        const categoriesNew  = this.categories.filter((item ) => item.id != id);
        this.categories = categoriesNew;
    }

}