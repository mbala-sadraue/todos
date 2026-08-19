import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserRepository } from './user.repository';

@Injectable()
export class UserService {
   constructor(private _userRepository: UserRepository){}

  create(createUserDto: CreateUserDto) {
    return this._userRepository.create(createUserDto);
  }

  findAll() {
    return this._userRepository.findAll();
  }

  findOne(id: number) {
    return this._userRepository.findOne(id);
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return  this._userRepository.update(id, updateUserDto);
  }

  remove(id: number) {
    return this._userRepository.remove(id);
  }
}
