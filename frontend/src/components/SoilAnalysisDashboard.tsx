import React from 'react';
import { format } from 'date-fns';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, Legend, ReferenceLine
} from 'recharts';
import { 
  Droplets, 
  Sprout, 
  AlertTriangle,
  TrendingUp,
  Leaf
} from 'lucide-react';
import type { SensorData } from '../types';

interface SoilAnalysisDashboardProps {
  data: SensorData[];
  onAlert: (message: string) => void;
}

const SoilMetricCard: React.FC<{
  title: string;
  value: number;
  unit: string;
  icon: React.ReactNode;
  status: 'normal' | 'warning' | 'danger';
  threshold: { min: number; max: number };
}> = ({ title, value, unit, icon, status, threshold }) => (
  <div className="bg-white rounded-lg shadow-md p-4">
    <div className="flex items-center justify-between mb-2">
      <span className="text-gray-600 font-medium">{title}</span>
      <div className={`
        ${status === 'normal' ? 'text-green-500' : ''}
        ${status === 'warning' ? 'text-amber-500' : ''}
        ${status === 'danger' ? 'text-red-500' : ''}
      `}>
        {icon}
      </div>
    </div>
    <div className="flex items-baseline">
      <span className="text-2xl font-bold">{value.toFixed(1)}</span>
      <span className="ml-1 text-gray-500">{unit}</span>
    </div>
    <div className="mt-2 text-sm text-gray-500">
      Ideal range: {threshold.min} - {threshold.max} {unit}
    </div>
  </div>
);

const SoilAnalysisDashboard: React.FC<SoilAnalysisDashboardProps> = ({ data, onAlert }) => {
  const latestData = data[data.length - 1];
  
  const getSoilStatus = (value: number, threshold: { min: number; max: number }) => {
    if (value < threshold.min || value > threshold.max) {
      return 'danger';
    }
    const buffer = (threshold.max - threshold.min) * 0.1;
    if (value < threshold.min + buffer || value > threshold.max - buffer) {
      return 'warning';
    }
    return 'normal';
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <SoilMetricCard
          title="Soil pH"
          value={latestData.soilPH}
          unit="pH"
          icon={<Droplets className="w-5 h-5" />}
          status={getSoilStatus(latestData.soilPH, { min: 6.0, max: 7.5 })}
          threshold={{ min: 6.0, max: 7.5 }}
        />
        <SoilMetricCard
          title="Soil Turbidity"
          value={latestData.soilTurbidity}
          unit="NTU"
          icon={<Sprout className="w-5 h-5" />}
          status={getSoilStatus(latestData.soilTurbidity, { min: 300, max: 400 })}
          threshold={{ min: 300, max: 400 }}
        />
        <SoilMetricCard
          title="Soil Moisture"
          value={latestData.soilMoisture}
          unit="%"
          icon={<Leaf className="w-5 h-5" />}
          status={getSoilStatus(latestData.soilMoisture, { min: 20, max: 60 })}
          threshold={{ min: 20, max: 60 }}
        />
        <SoilMetricCard
          title="Nitrogen Level"
          value={latestData.soilNutrients.nitrogen}
          unit="mg/kg"
          icon={<TrendingUp className="w-5 h-5" />}
          status={getSoilStatus(latestData.soilNutrients.nitrogen, { min: 20, max: 40 })}
          threshold={{ min: 20, max: 40 }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4">Soil pH Trends</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="timestamp"
                  tickFormatter={(time) => format(new Date(time), 'HH:mm')}
                />
                <YAxis domain={[5, 8]} />
                <Tooltip />
                <ReferenceLine y={6.0} stroke="#fbbf24" strokeDasharray="3 3" />
                <ReferenceLine y={7.5} stroke="#fbbf24" strokeDasharray="3 3" />
                <Line 
                  type="monotone" 
                  dataKey="soilPH" 
                  stroke="#3B82F6" 
                  name="Soil pH"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4">Soil Nutrients Analysis</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="timestamp"
                  tickFormatter={(time) => format(new Date(time), 'HH:mm')}
                />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area 
                  type="monotone" 
                  dataKey="soilNutrients.nitrogen" 
                  stackId="1"
                  stroke="#3B82F6" 
                  fill="#93C5FD"
                  name="Nitrogen"
                />
                <Area 
                  type="monotone" 
                  dataKey="soilNutrients.phosphorus" 
                  stackId="1"
                  stroke="#10B981" 
                  fill="#6EE7B7"
                  name="Phosphorus"
                />
                <Area 
                  type="monotone" 
                  dataKey="soilNutrients.potassium" 
                  stackId="1"
                  stroke="#F59E0B" 
                  fill="#FCD34D"
                  name="Potassium"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {latestData.soilPH < 6.0 || latestData.soilPH > 7.5 && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md">
          <div className="flex items-center">
            <AlertTriangle className="w-5 h-5 text-red-500 mr-2" />
            <p className="text-red-700">
              Soil pH level is outside optimal range. Consider soil amendments to adjust pH levels.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SoilAnalysisDashboard;