import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, Unique } from "typeorm";
import { UserRoleInterface } from "../interface/user.interface";
import { User } from "src/user/entities/user.entity";
import { Role } from "src/role/entities/role.entity";


@Entity()
@Unique(['userId', "roleId"])
export class UserRole implements UserRoleInterface {

    @PrimaryGeneratedColumn()
    id!: string;


    @Column()
    userId!: string;

    @Column()
    roleId!: string;

    // @Column()
    // name!: string;



    @ManyToOne(() => User, user => user.userRoles)
    user!: User

    @ManyToOne(() => Role, role => role.userRoles)
    role!: Role
}
