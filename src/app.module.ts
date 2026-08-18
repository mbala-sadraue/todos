import { Global, MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { CategoryModule } from './category/category.module';
// import { CategoryService } from './category/category.service';
import { LoggerMiddleware } from './logger.middleware';
import { ProductModule } from './product/product.module';
import { UserModule } from './user/user.module';

@Global()
@Module({
  imports: [
    CategoryModule,
    ProductModule,
    UserModule,
   
  ],
  controllers: [],
  providers: [
   
  ],
})
export class AppModule implements NestModule {

  configure(consumer: MiddlewareConsumer){

    consumer.apply(
      LoggerMiddleware
    ).exclude('').forRoutes({path:'categories', method: RequestMethod.GET})
  }
}
