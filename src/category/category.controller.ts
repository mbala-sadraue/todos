import { Body, Controller, Get, HttpCode, HttpException, HttpStatus, Param, ParseIntPipe, Post, Query, Redirect, Req, Request, UseGuards, UsePipes } from '@nestjs/common';
import { CategoryService } from './category.service';





@Controller('categories')
// @UseGuards(RoleGuard)
export class CategoryController {

    constructor(private _categoryService:CategoryService) { }


    @Get('/')
    findAll() {

         return this._categoryService.find()
    }
    // @Get('/test/*')
    // @HttpCode(401)
    // @Redirect('https://nestjs.com', 301)
    // getAll(): any {
    //     return { url: 'https://docs.nestjs.com/v5/', statusCode: 301 };
    //     // return 'any route that starts with tes'
    // }
    // @Get('/')
    // @UseGuards(RoleGuard)
    // @Roles(['admin'])
    // findAll(@User('lastName') user: any): CategoryDto[] {

    //     console.log('User ',user)
    //     // throw new HttpException('FORBIDDEN',HttpStatus.FORBIDDEN)
    //     return this.categoryService.getCategories();
    // }



}

function Guard(): (target: typeof CategoryController) => void | typeof CategoryController {
    throw new Error('Function not implemented.');
}

