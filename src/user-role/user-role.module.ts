import { Module } from '@nestjs/common';
import { UserRoleService } from './user-role.service';
import { UserRoleController } from './user-role.controller';
import { UserRole } from './entities/user-role.entity';

@Module({
  controllers: [UserRoleController],
  providers: [
    UserRoleService,
  {
    provide:'USER_ROLE_REPOSITORY',
    useFactory: async (dataSource) => {
      return dataSource.getRepository(UserRole);
    },
    inject:['DATA_SOURCE']
  }
  ],
})
export class UserRoleModule {}
