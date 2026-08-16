
import { Controller, Get, Post , Body } from '@nestjs/common';
import { ProductService } from './product.service';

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




}