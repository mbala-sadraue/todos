import {  Injectable } from '@nestjs/common'
import { ProductDto } from './dto/product.dto';

@Injectable()

export class  ProductService {


    private readonly products : ProductDto [] = [
         {
                id:1,
                category:1,
                name:'Eearfun 4 pro max'
            },{
                id:2,
                category:1,
                name:'Play station 4'
            }
    ]

    construct(){
        this.products.push(
            {
                id:2,
                category:1,
                name:'Iphone 14 promax'
            }
        )
    }

    getProducts () {
        return this.products;
    }

    createProduct ( { data }: { data: ProductDto}) {
        this.products.push(data)
    }



}