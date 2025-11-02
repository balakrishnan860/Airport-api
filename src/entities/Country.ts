import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { City } from "./City";

@Entity()
export class Country {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ length: 2, nullable: true })
  country_code_two?: string;

  @Column({ length: 3, nullable: true })
  country_code_three?: string;

  @Column({ type: "integer", nullable: true })
  mobile_code?: number;

  @Column({ type: "integer", nullable: true })
  continent_id?: number;

  @Column({ default: true })
  is_active!: boolean;

  @OneToMany(() => City, (city) => city.country)
  cities!: City[];
}
