import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

class WeatherService {
  static async getRainfallData(latitude, longitude) {
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${process.env.WEATHER_API_KEY}&units=metric`
      );
      
      // Convert precipitation from mm to cm if available, otherwise return 0
      const rainfall = response.data.rain ? response.data.rain['1h'] || 0 : 0;
      
      return {
        rainfall,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      console.error('Error fetching weather data:', error);
      return {
        rainfall: 0,
        timestamp: new Date().toISOString()
      };
    }
  }
}

export default WeatherService; 