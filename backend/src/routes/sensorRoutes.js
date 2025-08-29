import express from 'express';
import SensorController from '../controllers/sensorController.js';

const router = express.Router();

// Get latest data from all sensors
router.get('/latest', SensorController.getLatestData);

// Insert new sensor data
router.post('/soil', SensorController.insertSoilData);
router.post('/water', SensorController.insertWaterData);
router.post('/weather', SensorController.insertWeatherData);

// Get historical data
router.get('/historical', SensorController.getHistoricalData);

export default router; 