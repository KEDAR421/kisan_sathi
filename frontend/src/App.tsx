import React, { useState, useEffect } from 'react';
import { Sprout } from 'lucide-react';
import SearchBar from './components/SearchBar';
import SoilAnalysisDashboard from './components/SoilAnalysisDashboard';
import WaterQualityMonitor from './components/WaterQualityMonitor';
import MLRecommendations from './components/MLRecommendations';
import WeatherForecast from './components/WeatherForecast';
import PlantDiseaseDetection from './components/PlantDiseaseDetection';
import LanguageSelector from './components/LanguageSelector';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import type { 
  SensorData, 
  CropSuggestion, 
  Alert, 
  WeatherForecast as WeatherForecastType,
  DiseaseDetection 
} from './types';

// Mock data - replace with actual API calls
const mockSensorData: SensorData[] = Array.from({ length: 24 }, (_, i) => ({
  soilPH: 6.5 + Math.random() * 0.5,
  soilTurbidity: 340 + Math.random() * 20,
  waterPH: 7.0 + Math.random() * 0.3,
  waterTurbidity: 2.5 + Math.random() * 0.5,
  dissolvedOxygen: 8.0 + Math.random() * 1.0,
  temperature: 25 + Math.random() * 5,
  humidity: 65 + Math.random() * 10,
  pressure: 1013 + Math.random() * 5,
  timestamp: new Date(Date.now() - (23 - i) * 3600000).toISOString(),
  soilMoisture: 40 + Math.random() * 10,
  soilNutrients: {
    nitrogen: 30 + Math.random() * 5,
    phosphorus: 25 + Math.random() * 5,
    potassium: 20 + Math.random() * 5,
  }
}));

const mockWeatherForecast: WeatherForecastType[] = Array.from({ length: 7 }, (_, i) => ({
  date: new Date(Date.now() + i * 24 * 60 * 60 * 1000).toISOString(),
  temperature: {
    min: 18 + Math.random() * 5,
    max: 28 + Math.random() * 5,
  },
  humidity: 60 + Math.random() * 20,
  precipitation: Math.random() * 100,
  windSpeed: 5 + Math.random() * 15,
  description: ['sunny', 'cloudy', 'rain'][Math.floor(Math.random() * 3)],
}));

const mockSuggestions: CropSuggestion[] = [
  {
    name: 'Rice (Paddy)',
    confidenceScore: 0.92,
    explanation: 'Current soil pH and humidity levels are optimal for rice cultivation.',
    marketDemand: 'High',
    seasonalSuitability: 0.95,
    idealConditions: {
      soilPH: [5.5, 6.5],
      temperature: [20, 35],
      humidity: [60, 80],
      soilType: ['Clay', 'Clay Loam']
    },
    estimatedYield: {
      min: 4.5,
      max: 6.0,
      unit: 'tons/hectare'
    }
  },
  {
    name: 'Wheat',
    confidenceScore: 0.85,
    explanation: 'Temperature and pressure conditions favor wheat growth, though humidity is slightly high.',
    marketDemand: 'Medium',
    seasonalSuitability: 0.80,
    idealConditions: {
      soilPH: [6.0, 7.0],
      temperature: [15, 25],
      humidity: [50, 70],
      soilType: ['Loam', 'Sandy Loam']
    },
    estimatedYield: {
      min: 3.0,
      max: 4.5,
      unit: 'tons/hectare'
    }
  }
];

const mockAlerts: Alert[] = [
  {
    id: '1',
    type: 'warning',
    message: 'Water pH levels approaching upper threshold',
    timestamp: new Date().toISOString(),
    acknowledged: false,
    parameter: 'waterPH',
    value: 7.8,
    threshold: 7.5
  }
];

const AppContent: React.FC = () => {
  const { t, currentLanguage, setLanguage } = useLanguage();
  const [sensorData, setSensorData] = useState<SensorData[]>(mockSensorData);
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);
  const [searchResults, setSearchResults] = useState<any[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSensorData(prevData => {
        const newData = [...prevData.slice(1), {
          ...mockSensorData[0],
          timestamp: new Date().toISOString(),
        }];
        return newData;
      });
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleSearch = (query: string) => {
    // Implement actual search logic here
    console.log('Searching for:', query);
  };

  const handleAlert = (message: string) => {
    const newAlert: Alert = {
      id: Date.now().toString(),
      type: 'warning',
      message,
      timestamp: new Date().toISOString(),
      acknowledged: false,
      parameter: 'system',
      value: 0,
      threshold: 0
    };
    setAlerts(prev => [...prev, newAlert]);
  };

  const handleAcknowledgeAlert = (id: string) => {
    setAlerts(prev => 
      prev.map(alert => 
        alert.id === id ? { ...alert, acknowledged: true } : alert
      )
    );
  };

  const handleDiseaseDetection = (result: DiseaseDetection) => {
    handleAlert(`Plant disease detected: ${result.disease} (${(result.confidence * 100).toFixed(0)}% confidence)`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <img 
                src="/images/logo.png" 
                alt="Kishan Sathi Logo" 
                className="w-8 h-8"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://via.placeholder.com/32/22c55e/ffffff?text=KS';
                }}
              />
              <h1 className="ml-2 text-2xl font-bold text-gray-900">{t('appName')}</h1>
            </div>
            <LanguageSelector 
              currentLanguage={currentLanguage}
              onLanguageChange={setLanguage}
            />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-8 flex justify-center">
          <SearchBar onSearch={handleSearch} placeholder={t('search')} />
        </div>

        <div className="space-y-8">
          <section>
            <h2 className="text-xl font-semibold mb-4">{t('plantDiseaseDetection')}</h2>
            <div className="bg-white rounded-lg shadow-md p-6">
              <img 
                src="/images/plant-disease.jpg" 
                alt="Plant Disease Detection" 
                className="w-full h-48 object-cover rounded-lg mb-4"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://via.placeholder.com/800x200/22c55e/ffffff?text=Plant+Disease+Detection';
                }}
              />
              <PlantDiseaseDetection onDetection={handleDiseaseDetection} />
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">{t('soilAnalysis')}</h2>
            <div className="bg-white rounded-lg shadow-md p-6">
              <img 
                src="/images/soil-analysis.jpg" 
                alt="Soil Analysis" 
                className="w-full h-48 object-cover rounded-lg mb-4"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://via.placeholder.com/800x200/22c55e/ffffff?text=Soil+Analysis';
                }}
              />
              <SoilAnalysisDashboard 
                data={sensorData}
                onAlert={handleAlert}
              />
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">{t('waterQuality')}</h2>
            <div className="bg-white rounded-lg shadow-md p-6">
              <img 
                src="/images/water-quality.jpg" 
                alt="Water Quality" 
                className="w-full h-48 object-cover rounded-lg mb-4"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://via.placeholder.com/800x200/22c55e/ffffff?text=Water+Quality';
                }}
              />
              <WaterQualityMonitor 
                data={sensorData}
                alerts={alerts}
                onAcknowledgeAlert={handleAcknowledgeAlert}
              />
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">{t('weatherForecast')}</h2>
            <div className="bg-white rounded-lg shadow-md p-6">
              <img 
                src="/images/weather.jpg" 
                alt="Weather Forecast" 
                className="w-full h-48 object-cover rounded-lg mb-4"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://via.placeholder.com/800x200/22c55e/ffffff?text=Weather+Forecast';
                }}
              />
              <WeatherForecast 
                forecast={mockWeatherForecast}
                onAlert={handleAlert}
                liveSensorData={sensorData[sensorData.length - 1]}
              />
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">{t('cropRecommendations')}</h2>
            <div className="bg-white rounded-lg shadow-md p-6">
              <img 
                src="/images/crops.jpg" 
                alt="Crop Recommendations" 
                className="w-full h-48 object-cover rounded-lg mb-4"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://via.placeholder.com/800x200/22c55e/ffffff?text=Crop+Recommendations';
                }}
              />
              <MLRecommendations suggestions={mockSuggestions} />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;