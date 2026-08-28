import { Exclude, Expose } from 'class-transformer';
import { UserInterface } from '../interface/user.interface';
import { UserRole } from 'src/user-role/entities/user-role.entity';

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
  password!:string;

  constructor(partial: Partial<UserResponseDto>) {
    Object.assign(this, partial);
  }
  userRoles!: UserRole[];
}