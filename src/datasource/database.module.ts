
import { Global, Module } from '@nestjs/common';
import { databaseProviders } from './database.providers';

@Global() // Adicione o @Global() aqui
@Module({
  providers: [...databaseProviders],
  exports: [...databaseProviders],
})
export class DatabaseModule {}
