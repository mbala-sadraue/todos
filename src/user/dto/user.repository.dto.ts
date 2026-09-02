import { Exclude, Expose, Transform } from 'class-transformer';
import { UserInterface } from '../interface/user.interface';
import { UserRole } from 'src/user-role/entities/user-role.entity';
import { UserRoleDto } from 'src/user-role/dto/user-role.dto';

export class UserResponseDto implements UserInterface {
  id!: string;
  firstName!: string;
  lastName!: string;
  email!: string;
  emailVerify!: boolean;
  role!: string[];

  // Oculta o campo 'salt' na conversão do DTO
  @Exclude()
  salt!: string;

  @Exclude()
  password!: string;

  constructor(partial: Partial<UserResponseDto>) {
    Object.assign(this, partial);
  }

  @Transform(({ value }) => value?.map((userRole: UserRole) => userRole?.role.name))
  userRoles!: UserRoleDto[];
}