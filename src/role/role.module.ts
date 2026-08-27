import { Module } from '@nestjs/common';
import { RoleService } from './role.service';
import { RoleController } from './role.controller';
import { DataSource } from 'typeorm';
import { Role } from './entities/role.entity';

@Module({
  controllers: [RoleController],
  providers: [
   {
    provide:'ROLE_REPOSITORY',
    useFactory: async (dataSource: DataSource) =>{

      return dataSource.getRepository(Role)

    },

    inject:['DATA_SOURCE']
   },
  
  
    RoleService
  ],
})
export class RoleModule {}
