import { UserRole } from "src/user-role/entities/user-role.entity";
import { CreateUserDto } from "../dto/create-user.dto";
import { UserInterface } from "../interface/user.interface";
import {  Column, Entity, OneToMany, PrimaryGeneratedColumn, Unique } from 'typeorm'
import { UserRoleDto } from "src/user-role/dto/user-role.dto";


@Entity()
@Unique(['email'])
export class User implements UserInterface {
  
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({length:50})
  firstName!: string;
  
  @Column({length:50})
  lastName!: string;
  
  @Column({length:20,unique:true})
  email!: string;

  @Column({default:false})
  emailVerify!: boolean;

  // @Column('text')
  // username!:string;
  @Column({nullable:true})
  password!: string;
  
  @Column({nullable:true})
  salt!: string;
 
  // @Column('simple-json')
  // userRoles: string[] = ['user'];

  @OneToMany(() => UserRole, userRole => userRole.user)
  userRoles!:UserRoleDto[]


  static convertToUser(createUserDto: CreateUserDto): User {

    const user = new User()
    user.firstName = createUserDto.firstName
    user.lastName = createUserDto.lastName
    user.email = createUserDto.email
    // user.userRoles = createUserDto.role
    user.emailVerify = createUserDto.emailVerify
    user.password = createUserDto.password;
    return user;
  }
}
