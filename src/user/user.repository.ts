import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { randomUUID } from 'crypto';

const  users:User[] = [];
@Injectable()
export class UserRepository {
  create(createUserDto: CreateUserDto) {
    const user =  User.convertToUser(createUserDto);
    user.id = randomUUID()
     users.push(user);
     return user;
  }

  findAll(): User[] {
    return users;
  }

  findOne(id: number): User | null{
    const user = users.find( (user) => user.id == id.toString() )
     if(!user){
      return null;

     }
    return  user ;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
  
 

}
