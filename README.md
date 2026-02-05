# US Weather API

A Node.js Express API that provides weather data and forecasts for US cities. The application syncs weather data periodically using cron jobs and stores it in a PostgreSQL database using Prisma ORM.

## Features

- Get current weather information for cities
- Retrieve weather forecasts
- Automatic weather data synchronization every 15 minutes
- Daily forecast updates at 8 PM
- Temperature conversion from Celsius to Fahrenheit
- CORS enabled for cross-origin requests

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Scheduling**: node-cron
- **Package Manager**: pnpm

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL database
- pnpm or npm

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd us-weather-api
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/us_weather"
WEATHER_API_KEY=add your key from weatherapi.com here
```

Replace `user`, `password`, and `us_weather` with your PostgreSQL credentials.

### 4. Set Up the Database

Run Prisma migrations to set up the database schema:

```bash
pnpm prisma migrate dev
```

### 5. Start the Application

Development mode with watch:

```bash
pnpm watch
```

Production mode:

```bash
pnpm start
```

The API will be available at `http://localhost:3000`

## API Endpoints

### Get All Weather Information

```
GET /
```

Returns all cities with their current weather and forecasts.

### Get City Weather

```
GET /weather/:id
```

Returns weather information for a specific city by ID, including Fahrenheit temperatures.

**Parameters**:
- `id` (required): The city ID

**Response**:

```json
{
  "id": 1,
  "name": "New York",
  "country": "USA",
  "lat": 40.7128,
  "lon": -74.0060,
  "weather": {
    "tempC": 15,
    "tempF": 59,
    "condition": "Cloudy",
    "icon": "cloud.png",
    "updatedAt": "2026-02-05T10:30:00Z"
  },
  "forecasts": [...]
}
```

### Get All Cities

```
GET /cities
```

Returns a list of all cities in the database.

## Scheduled Jobs

- **Weather Sync**: Runs every 15 minutes to update current weather data
- **Forecast Sync**: Runs daily at 8 PM to update weather forecasts

## Database Schema

### City

- `id`: Auto-incrementing primary key
- `name`: City name
- `country`: Country name
- `lat`: Latitude coordinate
- `lon`: Longitude coordinate

### Weather

- `id`: Auto-incrementing primary key
- `tempC`: Temperature in Celsius
- `condition`: Weather condition
- `icon`: Weather icon identifier
- `updatedAt`: Last update timestamp
- `cityId`: Foreign key referencing City

### Forecast

- `date`: Forecast date (composite key)
- `minTempC`: Minimum temperature in Celsius
- `maxTempC`: Maximum temperature in Celsius
- `avgTempC`: Average temperature in Celsius
- `condition`: Weather condition
- `icon`: Weather icon identifier
- `cityId`: Foreign key referencing City (composite key)

## Utility Functions

### `tempCtoF(tempC)`

Converts temperature from Celsius to Fahrenheit.

**Parameters**:
- `tempC`: Temperature in Celsius

**Returns**: Temperature in Fahrenheit (rounded to 2 decimal places), or `null` if input is falsy

## Development

To view and manage the database:

```bash
pnpm prisma studio
```

This opens Prisma Studio where you can view and modify database records.

## License

ISC
