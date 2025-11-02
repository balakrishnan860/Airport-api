import { Router, Request, Response, NextFunction } from "express";
import { AppDataSource } from "../data-source";
import { Airport } from "../entities/Airport";
import NodeCache from "node-cache";
import * as dotenv from "dotenv";
dotenv.config();

const cacheTTL = parseInt(process.env.CACHE_TTL_SECONDS || "3600", 10);
const cache = new NodeCache({ stdTTL: cacheTTL, checkperiod: 120 });

const router = Router();

router.get("/:iata_code", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const rawIata = String(req.params.iata_code || "").toUpperCase().trim();

    if (!/^[A-Z]{3}$/.test(rawIata)) {
      return res.status(400).json({ error: "Invalid iata_code format. Expect 3 letters (e.g., 'AGR')" });
    }

    const cacheKey = `airport:${rawIata}`;
    const cached = cache.get(cacheKey);
    if (cached) return res.json(cached);

    const airportRepo = AppDataSource.getRepository(Airport);

    const airport = await airportRepo.findOne({
      where: { iata_code: rawIata },
      relations: ["city", "city.country"],
    });

    if (!airport) {
      return res.status(404).json({ error: "Airport not found" });
    }

    const response = {
      airport: {
        id: airport.id,
        icao_code: airport.icao_code ?? null,
        iata_code: airport.iata_code,
        name: airport.name,
        type: airport.type ?? null,
        latitude_deg: airport.latitude_deg ?? null,
        longitude_deg: airport.longitude_deg ?? null,
        elevation_ft: airport.elevation_ft ?? null,
        address: {
          city: airport.city
            ? {
                id: airport.city.id,
                name: airport.city.name,
                country_id: airport.city.country_id ?? null,
                is_active: airport.city.is_active,
                lat: airport.city.lat ?? null,
                long: airport.city.long ?? null,
              }
            : null,
          country: airport.city && airport.city.country
            ? {
                id: airport.city.country.id,
                name: airport.city.country.name,
                country_code_two: airport.city.country.country_code_two ?? null,
                country_code_three: airport.city.country.country_code_three ?? null,
                mobile_code: airport.city.country.mobile_code ?? null,
                continent_id: airport.city.country.continent_id ?? null,
              }
            : null,
        },
      },
    };

    cache.set(cacheKey, response);
    return res.json(response);
  } catch (err) {
    next(err);
  }
});

export default router;
