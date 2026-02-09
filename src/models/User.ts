import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({name: "users"})

export class User {
    @PrimaryGeneratedColumn("uuid")
    id!: string

    @Column({type: "varchar", length: 255, nullable: false, unique: true, })
    email!: string

    @Column({type: "varchar", length: 255, nullable: false})
    name!: string

    @Column({type: "text", nullable: false})
    password!: string

    @Column({type: "boolean", nullable: false, default: true})
    isActive!: boolean

    @CreateDateColumn({type: "timestamptz", nullable: false, default: () => "now()" })
    createdAt!: Date

        @Column({ default: 0 })
    failedLoginAttempts!: number;

    @Column({ default: false })
    isLocked!: boolean;

    @DeleteDateColumn({ type: "timestamptz" })
  deletedAt?: Date | null;
}