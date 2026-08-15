import { Global, MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { CategoryModule } from './category/category.module';
import { CategoryService } from './category/category.service';
import { LoggerMiddleware } from './logger.middleware';

@Global()
@Module({
  imports: [
    CategoryModule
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
