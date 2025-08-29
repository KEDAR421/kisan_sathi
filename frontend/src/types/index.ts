export interface SensorData {
  soilPH: number;
  soilTurbidity: number;
  waterPH: number;
  waterTurbidity: number;
  dissolvedOxygen: number;
  temperature: number;
  humidity: number;
  pressure: number;
  timestamp: string;
  soilMoisture: number;
  precipitation?: number;
  soilNutrients: {
    nitrogen: number;
    phosphorus: number;
    potassium: number;
  };
}

export interface WeatherForecast {
  date: string;
  temperature: {
    min: number;
    max: number;
  };
  humidity: number;
  precipitation: number;
  windSpeed: number;
  description: string;
}

export interface CropSuggestion {
  name: string;
  confidenceScore: number;
  explanation: string;
  marketDemand: 'High' | 'Medium' | 'Low';
  seasonalSuitability: number;
  idealConditions: {
    soilPH: [number, number];
    temperature: [number, number];
    humidity: [number, number];
    soilType: string[];
  };
  estimatedYield: {
    min: number;
    max: number;
    unit: string;
  };
}

export interface Alert {
  id: string;
  type: 'warning' | 'danger' | 'info';
  message: string;
  timestamp: string;
  acknowledged: boolean;
  parameter: string;
  value: number;
  threshold: number;
}

export interface SearchResult {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl?: string;
}

export interface DiseaseDetection {
  disease: string;
  confidence: number;
  description: string;
  treatment: string[];
  preventiveMeasures: string[];
}