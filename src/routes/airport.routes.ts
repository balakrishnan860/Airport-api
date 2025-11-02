import { Router } from "express";
import { AppDataSource } from "../data-source";
import { Airport } from "../entities/Airport";

const router = Router();
const airportRepo = AppDataSource.getRepository(Airport);

router.get("/:iata_code", async (req, res, next) => {
  try {
    const airport = await airportRepo.findOne({
      where: { iata_code: req.params.iata_code },
      relations: ["city", "city.country"],
    });

    if (!airport) {
      return res.status(404).json({ message: "Airport not found" });
    }

    res.json(airport);
  } catch (error) {
    next(error);
  }
});

export default router;
