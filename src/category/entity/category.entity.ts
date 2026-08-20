import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { CategoryInterface } from "../category.interface";

@Entity()
export class Category implements CategoryInterface{
    
    @PrimaryGeneratedColumn()
    id!: string;

    @Column({length: 50})
    name!: string;

}