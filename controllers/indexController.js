import { prisma } from "../lib/prisma.js";
import { tempCtoF } from "../lib/utils.js";

export const getAllWeatherInformation = async (req, res) => {
  try {
    const data = await prisma.city.findMany({
      include: {
        weather: {
          omit: {
            cityId: true,
          },
        },
        forecasts: {
          omit: {
            cityId: true,
          },
        },
      },
    });

    res.json(data);
  } catch (error) {
    res.status(500).json({ error });
  }
};

export const getCityWeather = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(401).json({ error: "City id is required" });
  }

  if (!Number.isInteger(+id)) {
    return res.status(401).json({ error: "City id is invalid" });
  }

  try {
    const data = await prisma.city.findUnique({
      where: { id: +id },
      include: {
        weather: {
          omit: {
            cityId: true,
          },
        },
        forecasts: {
          omit: {
            cityId: true,
          },
        },
      },
    });

    res.json({
      ...data,
      weather: {
        ...data.weather,
        tempF: tempCtoF(data.weather.tempC),
      },
      forecasts: data.forecasts.map((item) => ({
        ...item,
        avgTempF: tempCtoF(item.avgTempC),
        minTempF: tempCtoF(item.minTempC),
        maxTempF: tempCtoF(item.maxTempC),
      })),
    });
  } catch (error) {
    res.status(500).json({ error });
  }
};

export const getCities = async (req, res) => {
  try {
    const data = await prisma.city.findMany();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error });
  }
};
