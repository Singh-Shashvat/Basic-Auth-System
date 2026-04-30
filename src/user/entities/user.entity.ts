import { Entity,Column,PrimaryGeneratedColumn,CreateDateColumn } from "typeorm";

export enum Role { 
    USER = 'user',
    ADMIN = 'admin',
}

@Entity('users')
export class User{
    @PrimaryGeneratedColumn('uuid')
    id! : string;

    @Column()
    name! : string;

    @Column({unique : true})
    email! : string;

    @Column()
    password! : string;

    @Column({
        type : 'enum',
        enum : Role,
        default : Role.USER
    })
    role! : Role;

    @CreateDateColumn()
    createdAt! : Date;
}