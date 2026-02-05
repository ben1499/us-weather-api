import express from "express";
import {
  getCityWeather,
  getAllWeatherInformation,
  getCities,
} from "../controllers/indexController.js";

const router = express.Router();

router.get("/weather", getAllWeatherInformation);

router.get("/weather/:id", getCityWeather);

router.get("/cities", getCities);

export default router;
