import { Inject, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserRepository } from './user.repository';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UserService {
   constructor(@Inject('USER_REPOSITORY') private _userRepository: Repository<User>){}

  create(createUserDto: CreateUserDto) {
    return this._userRepository.create(createUserDto);
  }

  findAll() {
    return this._userRepository.find();
  }

  findOne(id: number) {
    // return this._userRepository.findOne(id);
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return  this._userRepository.update(id, updateUserDto);
  }

  remove(id: number) {
    // return this._userRepository.remove(id);
  }
}
