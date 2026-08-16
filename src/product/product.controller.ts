
import { Controller, Get, Post , Body, ParseIntPipe, Param, HttpException,HttpStatus } from '@nestjs/common';
import { ProductService } from './product.service';
import { ValidateIdNumberPipe } from './validate/validateIdPipe';

@Controller('products')
export class ProductController {

    constructor( private _productService:  ProductService){}


    @Get('/')
    findAll () {
       return  this._productService.getProducts();
    }

    @Post()
    createProduct(@Body()  productData: any  ){
        this._productService.createProduct({data: productData})
    }

    @Get('/:id')

    findOne(@Param('id', ParseIntPipe)  id:  string){
        

        console.log(typeof(id))
        

        if(typeof (id)  != "number"){
            throw new HttpException('Erro de algumas coisa', HttpStatus.FAILED_DEPENDENCY)
        }


    }


}