import React from 'react';
import { Plane as Plant, AlertTriangle } from 'lucide-react';
import type { CropSuggestion } from '../types';

interface MLRecommendationsProps {
  suggestions: CropSuggestion[];
}

const MLRecommendations: React.FC<MLRecommendationsProps> = ({ suggestions }) => {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold flex items-center gap-2">
        <Plant className="w-6 h-6 text-green-500" />
        Crop Recommendations
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {suggestions.map((suggestion, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md p-4 border-l-4"
            style={{
              borderLeftColor: `hsl(${suggestion.confidenceScore * 120}, 70%, 45%)`,
            }}
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-lg font-medium">{suggestion.name}</h3>
              <span
                className="text-sm font-semibold"
                style={{
                  color: `hsl(${suggestion.confidenceScore * 120}, 70%, 45%)`,
                }}
              >
                {(suggestion.confidenceScore * 100).toFixed(0)}% Match
              </span>
            </div>
            
            <p className="text-gray-600 text-sm mb-3">{suggestion.explanation}</p>
            
            <div className="space-y-2">
              <h4 className="text-sm font-medium flex items-center gap-1">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                Ideal Conditions:
              </h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>Soil pH: {suggestion.idealConditions.soilPH[0]} - {suggestion.idealConditions.soilPH[1]}</li>
                <li>Temperature: {suggestion.idealConditions.temperature[0]}°C - {suggestion.idealConditions.temperature[1]}°C</li>
                <li>Humidity: {suggestion.idealConditions.humidity[0]}% - {suggestion.idealConditions.humidity[1]}%</li>
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MLRecommendations;