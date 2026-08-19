import { CreateUserDto } from "../dto/create-user.dto";
import { UserInterface } from "../interface/user.interface";
import {  Column, Entity, PrimaryGeneratedColumn } from 'typeorm'


@Entity()
export class User implements UserInterface {
  
  @PrimaryGeneratedColumn()
  id!: string;

  @Column({})
  firstName!: string;
  
  @Column({})
  lastName!: string;
  
  @Column({})
  email!: string;

  @Column({})
  emailVerify!: boolean;
  @Column({})
  salt!: string;
 
  @Column({})
  role!: string[];


  static convertToUser(createUserDto: CreateUserDto): User {

    const user = new User()
    user.firstName = createUserDto.firstName
    user.lastName = createUserDto.lastName
    user.email = createUserDto.email
    user.role = createUserDto.role
    user.emailVerify = createUserDto.emailVerify
    return user;
  }
}
