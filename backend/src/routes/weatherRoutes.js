import express from 'express';
import WeatherController from '../controllers/weatherController.js';

const router = express.Router();

// Store weather data
router.post('/weather', WeatherController.storeWeatherData);

// Get latest weather data
router.get('/weather/latest', WeatherController.getLatestWeatherData);

export default router; 