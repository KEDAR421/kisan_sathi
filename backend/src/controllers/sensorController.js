import SensorData from '../models/sensorData.js';

class SensorController {
  static async getLatestData(req, res) {
    try {
      const [soilData, waterData, weatherData] = await Promise.all([
        SensorData.getLatestSoilData(),
        SensorData.getLatestWaterData(),
        SensorData.getLatestWeatherData()
      ]);

      res.json({
        soil: soilData,
        water: waterData,
        weather: weatherData
      });
    } catch (error) {
      console.error('Error fetching sensor data:', error);
      res.status(500).json({ error: 'Failed to fetch sensor data' });
    }
  }

  static async insertSoilData(req, res) {
    try {
      const { ph, moisture } = req.body;
      const data = await SensorData.insertSoilData(ph, moisture);
      res.status(201).json(data);
    } catch (error) {
      console.error('Error inserting soil data:', error);
      res.status(500).json({ error: 'Failed to insert soil data' });
    }
  }

  static async insertWaterData(req, res) {
    try {
      const { turbidity, tds, ph } = req.body;
      const data = await SensorData.insertWaterData(turbidity, tds, ph);
      res.status(201).json(data);
    } catch (error) {
      console.error('Error inserting water data:', error);
      res.status(500).json({ error: 'Failed to insert water data' });
    }
  }

  static async insertWeatherData(req, res) {
    try {
      const { temperature, pressure, humidity, rainfall } = req.body;
      const data = await SensorData.insertWeatherData(temperature, pressure, humidity, rainfall);
      res.status(201).json(data);
    } catch (error) {
      console.error('Error inserting weather data:', error);
      res.status(500).json({ error: 'Failed to insert weather data' });
    }
  }

  static async getHistoricalData(req, res) {
    try {
      const { table, hours } = req.query;
      const data = await SensorData.getHistoricalData(table, hours);
      res.json(data);
    } catch (error) {
      console.error('Error fetching historical data:', error);
      res.status(500).json({ error: 'Failed to fetch historical data' });
    }
  }
}

export default SensorController; 