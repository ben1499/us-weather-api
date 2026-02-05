import { prisma } from "../lib/prisma.js";

const US_CITIES = [
  {
    name: "New York",
  },
  {
    name: "Los Angeles",
  },
  {
    name: "Chicago",
  },
  {
    name: "San Francisco",
  },
  {
    name: "Boston",
  },
];

let cities = null;
let createdCities = null;

export async function initWeatherData() {
  await syncWeather();
  await syncWeatherForecast();
}

export async function syncWeather() {
  console.log("syncWeather run");
  try {
    cities = await prisma.city.findMany();
    let firstCall = false;

    if (cities.length === 0) {
      cities = US_CITIES;
      firstCall = true;
    }

    const weatherDataPromises = cities.map((city) =>
      fetch(
        `https://api.weatherapi.com/v1/current.json?key=${process.env.WEATHER_API_KEY}&q=${city.name}`,
      ).then((res) => res.json()),
    );

    const weatherDataArray = await Promise.all(weatherDataPromises);

    cities = cities.map((city, idx) => ({
      ...city,
      ...weatherDataArray[idx].location,
      tempC: weatherDataArray[idx].current.temp_c,
      condition: weatherDataArray[idx].current.condition.text,
      icon: weatherDataArray[idx].current.condition.icon,
    }));

    if (firstCall) {
      createdCities = await prisma.city.createManyAndReturn({
        data: [
          {
            name: cities[0].name,
            country: cities[0].country,
            lat: cities[0].lat,
            lon: cities[0].lon,
          },
          {
            name: cities[1].name,
            country: cities[1].country,
            lat: cities[1].lat,
            lon: cities[1].lon,
          },

          {
            name: cities[2].name,
            country: cities[2].country,
            lat: cities[2].lat,
            lon: cities[2].lon,
          },

          {
            name: cities[3].name,
            country: cities[3].country,
            lat: cities[3].lat,
            lon: cities[3].lon,
          },

          {
            name: cities[4].name,
            country: cities[4].country,
            lat: cities[4].lat,
            lon: cities[4].lon,
          },
        ],
      });

      await Promise.all(
        createdCities.map((city, idx) =>
          prisma.weather.create({
            data: {
              cityId: city.id,
              tempC: cities[idx].tempC,
              condition: cities[idx].condition,
              icon: cities[idx].icon,
              updatedAt: new Date(),
            },
          }),
        ),
      );
    } else {
      await Promise.all(
        cities.map((city) =>
          prisma.weather.update({
            where: {
              cityId: city.id,
            },
            data: {
              tempC: city.tempC,
              condition: city.condition,
              icon: city.icon,
              updatedAt: new Date(),
            },
          }),
        ),
      );
    }
  } catch (err) {
    console.log(err);
    throw err;
  }
}

export async function syncWeatherForecast() {
  console.log("syncForecast run");

  cities = createdCities || cities;

  if (!cities || cities?.length === 0) {
    cities = await prisma.city.findMany();
  }

  for (const city of cities) {
    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${process.env.WEATHER_API_KEY}&q=${city.name}&days=3`,
      );
      const data = await response.json();

      // delete previous 3 day forecasts of city
      await prisma.forecast.deleteMany({
        where: {
          cityId: city.id,
        },
      });
      
      for (const item of data.forecast.forecastday) {
        await prisma.forecast.create({
          data: {
            date: new Date(`${item.date}T00:00:00Z`),
            minTempC: item.day.mintemp_c,
            maxTempC: item.day.maxtemp_c,
            avgTempC: item.day.avgtemp_c,
            condition: item.day.condition.text,
            icon: item.day.condition.icon,
            cityId: city.id,
          },
        });
      }
    } catch (err) {
      console.log(err);
      throw err;
    }
  }
}
