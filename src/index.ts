import "reflect-metadata";
import express from "express";
import morgan from "morgan";
import airportRoutes from "./routes/airport.routes";
import { AppDataSource } from "./data-source";
import { errorHandler } from "./middleware/errorHandler";

const app = express();
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/airport", airportRoutes);
app.get("/", (_, res) => res.send("Airport Info API running "));
app.use(errorHandler);

// ✅ Initialize DB once before server starts
AppDataSource.initialize()
  .then(() => {
    console.log("Database initialized");
    app.listen(3000, () => {
      console.log("Server running on http://localhost:3000");
    });
  })
  .catch((err) => {
    console.error("Error during Data Source initialization:", err);
  });
