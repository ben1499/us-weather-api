import express from "express";
import indexRouter from "./routes/index.js";
import { initWeatherData, syncWeather, syncWeatherForecast } from "./services/weatherSync.js";
import cron from "node-cron";
import cors from "cors"

const app = express();
const port = 3000;
// app.get("/", (req, res) => {
//   res.send("Hello World!");
// });

app.use(cors());

app.use("/", indexRouter);

initWeatherData();

// every 15 minutes
cron.schedule("*/15 * * * *", () => {
  syncWeather();
});

// everyday at 8 pm
cron.schedule("0 20 * * *", () => {
  syncWeatherForecast();
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
