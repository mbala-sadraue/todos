import { Body, Controller, Get, HttpCode, HttpException, HttpStatus, Param, ParseIntPipe, Post, Query, Redirect, Req, Request, Res, UsePipes } from '@nestjs/common';
import { CategoryService } from './category.service';
import { CategoryDto } from 'src/dto/category';
import { ValidatePipe } from './validate.pipline';




@Controller('categories')
export class CategoryController {

    constructor(private categoryService: CategoryService) { }

    @Get('/test/*')
    @HttpCode(401)
    @Redirect('https://nestjs.com', 301)
    getAll(): any {
        return { url: 'https://docs.nestjs.com/v5/', statusCode: 301 };
        // return 'any route that starts with tes'
    }
    @Get('/')
    findAll(): CategoryDto[] {

        // throw new HttpException('FORBIDDEN',HttpStatus.FORBIDDEN)
        return this.categoryService.getCategories();
    }

    @Get('/query')
    queryCategories(@Query('query') query: string, @Query('name') nome: string, @Query('age') idade: string): any {
        return this.categoryService.getCategoriesByQuery(query)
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
    findOne(@Req() request: Request, @Param('id', ParseIntPipe) id: string): CategoryDto | null {

        return this.categoryService.getCategoryById(parseInt(id));
    }


    @Post()
    @UsePipes(new ValidatePipe)
    createCategory(@Body() category: any): void {
        this.categoryService.createCategory({ data: category })
    }
}