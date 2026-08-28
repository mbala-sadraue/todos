import { Column, PrimaryGeneratedColumn } from "typeorm";
import { UserRoleInterface } from "../interface/user.interface";

export class UserRole implements UserRoleInterface {

    @PrimaryGeneratedColumn()
    id!: string;


    @Column()
    userId!:string;

    @Column()
    roleId! :string;

}
