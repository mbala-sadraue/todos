import { Global, MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { CategoryModule } from './category/category.module';
// import { CategoryService } from './category/category.service';
import { LoggerMiddleware } from './logger.middleware';
import { ProductModule } from './product/product.module';
import { UserModule } from './user/user.module';
import{TypeOrmModule } from '@nestjs/typeorm'
import { DatabaseModule } from './datasource/database.module';
import { RoleResolver } from './role/role.resolver';
import { RoleModule } from './role/role.module';

@Global()
@Module({
  imports: [
    CategoryModule,
    ProductModule,
    UserModule,
    DatabaseModule,
    RoleModule,
    // TypeOrmModule.forRoot({
    //   type:'mysql',
    //   host:'localhost',
    //   'port':3306,
    //   username: 'root',
    //   password: 'mbala935',
    //   database: 'todo',
    //   entities: [],
    //   synchronize: true
    // })
   
  ],
  controllers: [],
  providers: [
   
  RoleResolver],
})
export class AppModule implements NestModule {

  configure(consumer: MiddlewareConsumer){

    consumer.apply(
      LoggerMiddleware
    ).exclude('').forRoutes({path:'categories', method: RequestMethod.GET})
  }
}
