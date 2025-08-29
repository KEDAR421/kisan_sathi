import React from 'react';
import {
  Cloud,
  CloudRain,
  Sun,
  Wind,
  Thermometer,
  Droplets,
  AlertTriangle,
  Gauge,
  Umbrella
} from 'lucide-react';
import type { WeatherForecast, SensorData } from '../types';

interface WeatherForecastProps {
  forecast: WeatherForecast[];
  onAlert: (message: string) => void;
  liveSensorData?: SensorData;
}

const getWeatherIcon = (description: string) => {
  switch (description.toLowerCase()) {
    case 'rain':
      return <CloudRain className="w-8 h-8 text-blue-500" />;
    case 'cloudy':
      return <Cloud className="w-8 h-8 text-gray-500" />;
    case 'sunny':
      return <Sun className="w-8 h-8 text-amber-500" />;
    default:
      return <Sun className="w-8 h-8 text-amber-500" />;
  }
};

const WeatherForecast: React.FC<WeatherForecastProps> = ({ forecast, onAlert, liveSensorData }) => {
  return (
    <div className="space-y-6">
      {liveSensorData && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Live Weather Data</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex flex-col items-center p-4 rounded-lg bg-gray-50">
              <Thermometer className="w-6 h-6 text-red-500 mb-2" />
              <span className="text-sm font-medium text-gray-500">Temperature</span>
              <span className="text-lg font-semibold">{liveSensorData.temperature.toFixed(2)}°C</span>
            </div>
            <div className="flex flex-col items-center p-4 rounded-lg bg-gray-50">
              <Droplets className="w-6 h-6 text-blue-500 mb-2" />
              <span className="text-sm font-medium text-gray-500">Humidity</span>
              <span className="text-lg font-semibold">{liveSensorData.humidity.toFixed(2)}%</span>
            </div>
            <div className="flex flex-col items-center p-4 rounded-lg bg-gray-50">
              <Gauge className="w-6 h-6 text-purple-500 mb-2" />
              <span className="text-sm font-medium text-gray-500">Pressure</span>
              <span className="text-lg font-semibold">{liveSensorData.pressure.toFixed(2)} hPa</span>
            </div>
            <div className="flex flex-col items-center p-4 rounded-lg bg-gray-50">
              <Umbrella className="w-6 h-6 text-blue-500 mb-2" />
              <span className="text-sm font-medium text-gray-500">Rainfall</span>
              <span className="text-lg font-semibold">{liveSensorData.precipitation?.toFixed(2) || '0.00'} mm</span>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">7-Day Weather Forecast</h2>
        <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
          {forecast.map((day, index) => (
            <div
              key={index}
              className="flex flex-col items-center p-4 rounded-lg bg-gray-50"
            >
              <span className="text-sm font-medium text-gray-500">
                {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
              </span>
              {getWeatherIcon(day.description)}
              <div className="mt-2 text-center">
                <div className="flex items-center justify-center gap-1">
                  <Thermometer className="w-4 h-4 text-red-500" />
                  <span className="font-medium">
                    {day.temperature.max.toFixed(2)}°C
                  </span>
                </div>
                <span className="text-sm text-gray-500">
                  {day.temperature.min.toFixed(2)}°C
                </span>
              </div>
              <div className="mt-2 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <Droplets className="w-4 h-4" />
                  {day.humidity.toFixed(2)}%
                </div>
                <div className="flex items-center gap-1">
                  <Wind className="w-4 h-4" />
                  {day.windSpeed.toFixed(2)} km/h
                </div>
                <div className="flex items-center gap-1">
                  <Umbrella className="w-4 h-4" />
                  {day.precipitation.toFixed(2)} mm
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {forecast.some(day => day.temperature.max > 35 || day.precipitation > 80) && (
        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-md">
          <div className="flex items-center">
            <AlertTriangle className="w-5 h-5 text-amber-500 mr-2" />
            <div>
              <p className="text-amber-700 font-medium">Weather Alert</p>
              <p className="text-amber-600 text-sm">
                Extreme weather conditions detected. Take necessary precautions for crop protection.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherForecast;