import "reflect-metadata";
import { DataSource } from "typeorm";
import { Airport } from "./entities/Airport";
import { City } from "./entities/City";
import { Country } from "./entities/Country";
import * as dotenv from "dotenv";
dotenv.config();

export const AppDataSource = new DataSource({
  type: "sqlite",
  database: "airport.db",
  synchronize: true,
  logging: false,
  entities: [Country, City, Airport],
});
