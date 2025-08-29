import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Droplets, Thermometer, Wind, Gauge } from 'lucide-react';
import type { SensorData } from '../types';

interface SensorDashboardProps {
  data: SensorData[];
}

const SensorGauge: React.FC<{ value: number; label: string; icon: React.ReactNode }> = ({
  value,
  label,
  icon,
}) => (
  <div className="bg-white p-4 rounded-lg shadow-md">
    <div className="flex items-center justify-between mb-2">
      <span className="text-gray-600">{label}</span>
      {icon}
    </div>
    <div className="text-2xl font-bold">{value.toFixed(1)}</div>
  </div>
);

const SensorDashboard: React.FC<SensorDashboardProps> = ({ data }) => {
  const latestData = data[data.length - 1];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <SensorGauge
          value={latestData.soilPH}
          label="Soil pH"
          icon={<Droplets className="w-5 h-5 text-blue-500" />}
        />
        <SensorGauge
          value={latestData.temperature}
          label="Temperature (°C)"
          icon={<Thermometer className="w-5 h-5 text-red-500" />}
        />
        <SensorGauge
          value={latestData.humidity}
          label="Humidity (%)"
          icon={<Wind className="w-5 h-5 text-green-500" />}
        />
        <SensorGauge
          value={latestData.pressure}
          label="Pressure (hPa)"
          icon={<Gauge className="w-5 h-5 text-purple-500" />}
        />
      </div>

      <div className="bg-white p-4 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4">Soil Metrics History</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="timestamp" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="soilPH" stroke="#3B82F6" name="Soil pH" />
              <Line type="monotone" dataKey="soilTurbidity" stroke="#10B981" name="Soil Turbidity" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default SensorDashboard;