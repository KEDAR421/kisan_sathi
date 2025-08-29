import WeatherService from '../services/weatherService.js';
import { pool } from '../config/database.js';

class WeatherController {
  static async storeWeatherData(req, res) {
    const { temperature, pressure, humidity, latitude, longitude } = req.body;
    
    try {
      // Get rainfall data from weather API
      const { rainfall } = await WeatherService.getRainfallData(latitude, longitude);
      
      // Store all weather data in database
      const result = await pool.query(
        `INSERT INTO weather_data (temperature, pressure, humidity, rainfall)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [temperature, pressure, humidity, rainfall]
      );
      
      res.status(201).json({
        success: true,
        data: result.rows[0]
      });
    } catch (error) {
      console.error('Error storing weather data:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to store weather data'
      });
    }
  }

  static async getLatestWeatherData(req, res) {
    try {
      const result = await pool.query(
        `SELECT * FROM weather_data 
         ORDER BY timestamp DESC 
         LIMIT 1`
      );
      
      if (result.rows.length === 0) {
        return res.status(404).json({
          success: false,
          error: 'No weather data found'
        });
      }
      
      res.status(200).json({
        success: true,
        data: result.rows[0]
      });
    } catch (error) {
      console.error('Error fetching weather data:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch weather data'
      });
    }
  }
}

export default WeatherController; 