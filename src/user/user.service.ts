import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Repository, } from 'typeorm';
import { User } from './entities/user.entity';
import { plainToInstance } from 'class-transformer';
import { UserResponseDto } from './dto/user.repository.dto';
import { CryptUtil } from 'common/utils/crypt.util';

@Injectable()
export class UserService {
   constructor(@Inject('USER_REPOSITORY') private _userRepository: Repository<User>){}

  async create(createUserDto: CreateUserDto) {
    const  user =  this._userRepository.create(createUserDto);
    const createUser  = await this._userRepository.save(user)

    return this.mapToDto(createUser);
  }

// FIND ALL
  async findAll(): Promise<UserResponseDto[]> {
    const users = await this._userRepository.find({
      relations:{
        userRoles:{
          role:true
        }
      }  
    });
    return users.map((user) => this.mapToDto(user));
  }

  // FIND ONE BY ID
  async findOne(id: string): Promise<UserResponseDto> {
    const user = await this._userRepository.findOneBy({ id });

    if (!user) {
      throw new NotFoundException(`Usuário com ID "${id}" não encontrado.`);
    }

    return this.mapToDto(user);
  }

  // UPDATE
  async update(id: string, updateUserDto: UpdateUserDto): Promise<UserResponseDto> {
    // 1. Verifica se o registro existe
    const user = await this._userRepository.findOneBy({ id });

    if (!user) {
      throw new NotFoundException(`Usuário com ID "${id}" não encontrado.`);
    }

    // 2. Mescla as alterações no usuário existente
    this._userRepository.merge(user, updateUserDto);

    // 3. Salva no banco de dados
    const updatedUser = await this._userRepository.save(user);

    return this.mapToDto(updatedUser);
  }

  // REMOVE
  async remove(id: string): Promise<{ message: string }> {
    const user = await this._userRepository.findOneBy({ id });

    if (!user) {
      throw new NotFoundException(`Usuário com ID "${id}" não encontrado.`);
    }

    await this._userRepository.remove(user);

    return { message: `Usuário com ID "${id}" removido com sucesso.` };
  }


  async  validateUserPassword(username:string, password:string){

    const user = await this._userRepository.findOne({
      where:{email:username}
    });


    if(user  && await (CryptUtil.validatePassword(password, user.password, user.salt))){

      return plainToInstance(UserResponseDto,user)

    }else{
      return null;
    }
  }


  // Função auxiliar para mapear de Entity -> DTO
  private mapToDto(user: User): UserResponseDto {
    return plainToInstance(UserResponseDto, user, {
      excludeExtraneousValues: false, // Mantém todas as propriedades do DTO
    });
  }
}
