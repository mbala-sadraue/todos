import { Column, Entity, JoinTable, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Role {

@PrimaryGeneratedColumn('uuid')
id!: string;

@Column({length:20})
name! : string 


// @JoinTable()
@OneToMany(() => Role, role => role.userRoles)
userRoles! : Role[] 
}
