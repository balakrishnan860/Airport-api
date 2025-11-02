import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { City } from "./City";

@Entity()
export class Airport {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 10, nullable: true })
  icao_code?: string;

  @Column({ length: 3 })
  iata_code!: string;

  @Column()
  name!: string;

  @Column({ nullable: true })
  type?: string;

  @Column({ type: "float", nullable: true })
  latitude_deg?: number;

  @Column({ type: "float", nullable: true })
  longitude_deg?: number;

  @Column({ type: "integer", nullable: true })
  elevation_ft?: number;

  @Column({ type: "integer", nullable: true })
  city_id?: number;

  @ManyToOne(() => City, (city) => city.airports, { nullable: true, onDelete: "SET NULL" })
  @JoinColumn({ name: "city_id" })
  city?: City;
}
