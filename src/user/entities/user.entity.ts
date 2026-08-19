import { CreateUserDto } from "../dto/create-user.dto";
import { UserInterface } from "../interface/user.interface";

export class User implements UserInterface {
  id!: string;

  firstName!: string;

  lastName!: string;

  email!: string;

  emailVerify!: boolean;
  
  salt!: string;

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
