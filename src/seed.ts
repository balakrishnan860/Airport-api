import { AppDataSource } from "./data-source";
import { Country } from "./entities/Country";
import { City } from "./entities/City";
import { Airport } from "./entities/Airport";

async function seed() {
  await AppDataSource.initialize();
  const countryRepo = AppDataSource.getRepository(Country);
  const cityRepo = AppDataSource.getRepository(City);
  const airportRepo = AppDataSource.getRepository(Airport);

  await airportRepo.clear();
  await cityRepo.clear();
  await countryRepo.clear();

  const india = countryRepo.create({
    name: "India",
    country_code_two: "IN",
    country_code_three: "IND",
    mobile_code: 91,
    continent_id: 1,
    is_active: true,
  });
  await countryRepo.save(india);

  const agra = cityRepo.create({
    name: "Agra",
    country_id: india.id,
    lat: 27.18,
    long: 78.02,
    is_active: true,
    country: india
  });
  await cityRepo.save(agra);

  const agrAirport = airportRepo.create({
    icao_code: "VIAG",
    iata_code: "AGR",
    name: "Agra Airport / Agra Air Force Station",
    type: "medium_airport",
    latitude_deg: 27.157683,
    longitude_deg: 77.960942,
    elevation_ft: 551,
    city_id: agra.id,
    city: agra
  });
  await airportRepo.save(agrAirport);

  console.log("Seed complete. Created India -> Agra -> AGR");
  await AppDataSource.destroy();
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
