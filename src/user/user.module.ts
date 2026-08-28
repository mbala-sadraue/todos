import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
// import { UserRepository } from './user.repository';
import { DataSource } from 'typeorm';
import { User } from './entities/user.entity';

@Module({
  controllers: [UserController],
  providers: [
    {
      provide:'USER_REPOSITORY',
      useFactory: async (dataSource:DataSource) => dataSource.getRepository(User),
      inject:['DATA_SOURCE']
    },
    
    UserService],
    exports:[
      UserService
    ]
})
export class UserModule {}
