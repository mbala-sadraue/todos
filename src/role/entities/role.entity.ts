import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Role {

@PrimaryGeneratedColumn('uuid')
id!: string;

@Column({length:20})
name! : string 
}
