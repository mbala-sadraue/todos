import { Body, Controller, Get, HttpCode, Param, Post, Query, Redirect, Req, Request, Res } from '@nestjs/common';



interface Category {
    id: number;
    name: string;
}
let categories: Category[] = [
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
@Controller('categories')
export class CategoryController {

    @Get('/test/*')
    @HttpCode(401)
    @Redirect('https://nestjs.com', 301)
    getAll(): any{
        return { url: 'https://docs.nestjs.com/v5/', statusCode: 301 };
        // return 'any route that starts with tes'
    }
    @Get('/')
    findAll(): Category[] {
        return categories;
    }

    @Get('/query')
    queryCategories(@Query('query') query: string, @Query('name') nome: string, @Query('age') idade: string): any {
        return {
            query: query,
            name: nome,
            age: parseInt(idade)
        };
    }

    @Get('/:id/:name')
    getCategories(@Request() request: Request, @Param('id') id: string, @Param('name') name: string): any {

        const data = {
            id: id,
            name: name,
            url: request.url,
            method: request.method
        }
        return data
    }
    @Get('/:id')
    findOne(@Req() request: Request, @Param('id') id: string): Category | string {
        const category = categories.find((category: Category) => category.id == parseInt(id));
        if (!category) {
            return "null";
        }
        return category;
    }

    @Post()
    createCategory(@Body() category: any): void {

        categories.push(category)

    }


}