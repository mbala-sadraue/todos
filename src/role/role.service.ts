import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { Repository, } from 'typeorm';
import { Role } from './entities/role.entity';
import { plainToInstance } from 'class-transformer';
import { RoleResponseDto } from './dto/role.repository.dto';

@Injectable()
export class RoleService {
   constructor(@Inject('ROLE_REPOSITORY') private _roleRepository: Repository<Role>){}

  async create(createRoleDto: CreateRoleDto) {
    const  role =  this._roleRepository.create(createRoleDto);
    const createRole  = await this._roleRepository.save(role)

    return this.mapToDto(createRole);
  }

// FIND ALL
  async findAll(): Promise<RoleResponseDto[]> {
    const roles = await this._roleRepository.find();
    return roles.map((role) => this.mapToDto(role));
  }

  // FIND ONE BY ID
  async findOne(id: string): Promise<RoleResponseDto> {
    const role = await this._roleRepository.findOneBy({ id });

    if (!role) {
      throw new NotFoundException(`Usuário com ID "${id}" não encontrado.`);
    }

    return this.mapToDto(role);
  }

  // UPDATE
  async update(id: string, updateRoleDto: UpdateRoleDto): Promise<RoleResponseDto> {
    // 1. Verifica se o registro existe
    const role = await this._roleRepository.findOneBy({ id });

    if (!role) {
      throw new NotFoundException(`Usuário com ID "${id}" não encontrado.`);
    }

    // 2. Mescla as alterações no usuário existente
    this._roleRepository.merge(role, updateRoleDto);

    // 3. Salva no banco de dados
    const updatedRole = await this._roleRepository.save(role);

    return this.mapToDto(updatedRole);
  }

  // REMOVE
  async remove(id: string): Promise<{ message: string }> {
    const role = await this._roleRepository.findOneBy({ id });

    if (!role) {
      throw new NotFoundException(`Usuário com ID "${id}" não encontrado.`);
    }

    await this._roleRepository.remove(role);

    return { message: `Usuário com ID "${id}" removido com sucesso.` };
  }


  // Função auxiliar para mapear de Entity -> DTO
  private mapToDto(role: Role): RoleResponseDto {
    return plainToInstance(RoleResponseDto, role, {
      excludeExtraneousValues: false, // Mantém todas as propriedades do DTO
    });
  }
}
