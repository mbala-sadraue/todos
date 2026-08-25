import { Module } from '@nestjs/common';
import { RoleService } from './role.service';
import { RoleController } from './role.controller';
import { DataSource } from 'typeorm';
import { User } from 'src/user/entities/user.entity';

@Module({
  controllers: [RoleController],
  providers: [
   {
    provide:'ROLE_REPOSITORY',
    useFactory: async (dataSource: DataSource) =>{

      return dataSource.getRepository(User)

    },

    inject:['DATA_SOURCE']
   },
  
  
    RoleService
  ],
})
export class RoleModule {}
