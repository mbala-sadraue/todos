import { Global, Module } from '@nestjs/common';
import { CategoryModule } from './category/category.module';
import { CategoryService } from './category/category.service';

@Global()
@Module({
  imports: [
    CategoryModule
  ],
  controllers: [],
  providers: [
   CategoryService,
  ],
})
export class AppModule {}
