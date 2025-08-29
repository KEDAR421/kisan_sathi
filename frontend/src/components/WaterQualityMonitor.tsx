import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from 'recharts';
import { Droplets, AlertTriangle, Waves } from 'lucide-react';
import type { SensorData, Alert } from '../types';

interface WaterQualityMonitorProps {
  data: SensorData[];
  alerts: Alert[];
  onAcknowledgeAlert: (id: string) => void;
}

const WaterQualityMonitor: React.FC<WaterQualityMonitorProps> = ({
  data,
  alerts,
  onAcknowledgeAlert
}) => {
  const latestData = data[data.length - 1];

  const waterParameters = [
    {
      label: 'Water pH',
      value: latestData.waterPH,
      ideal: { min: 6.5, max: 7.5 },
      unit: 'pH',
      icon: <Droplets className="w-5 h-5" />
    },
    {
      label: 'Turbidity',
      value: latestData.waterTurbidity,
      ideal: { min: 0, max: 5 },
      unit: 'NTU',
      icon: <Waves className="w-5 h-5" />
    },
    {
      label: 'Dissolved Oxygen',
      value: latestData.dissolvedOxygen,
      ideal: { min: 6, max: 10 },
      unit: 'mg/L',
      icon: <Droplets className="w-5 h-5" />
    }
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {waterParameters.map((param, index) => {
          const isWarning = 
            param.value < param.ideal.min || 
            param.value > param.ideal.max;

          return (
            <div 
              key={index}
              className={`bg-white rounded-lg shadow-md p-4 ${
                isWarning ? 'border-l-4 border-amber-500' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600 font-medium">{param.label}</span>
                <div className={isWarning ? 'text-amber-500' : 'text-blue-500'}>
                  {param.icon}
                </div>
              </div>
              <div className="flex items-baseline">
                <span className="text-2xl font-bold">{param.value.toFixed(1)}</span>
                <span className="ml-1 text-gray-500">{param.unit}</span>
              </div>
              <div className="mt-2 text-sm text-gray-500">
                Ideal range: {param.ideal.min} - {param.ideal.max} {param.unit}
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4">Water pH Trends</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="timestamp" />
                <YAxis domain={[6, 8]} />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="waterPH" 
                  stroke="#3B82F6" 
                  strokeWidth={2}
                  name="Water pH"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4">Turbidity & Dissolved Oxygen</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="timestamp" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Bar 
                  yAxisId="left"
                  dataKey="waterTurbidity" 
                  fill="#93C5FD" 
                  name="Turbidity"
                />
                <Bar 
                  yAxisId="right"
                  dataKey="dissolvedOxygen" 
                  fill="#6EE7B7" 
                  name="Dissolved Oxygen"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {alerts.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-4">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            Water Quality Alerts
          </h3>
          <div className="space-y-2">
            {alerts.map(alert => (
              <div 
                key={alert.id}
                className={`p-4 rounded-md ${
                  alert.type === 'danger' ? 'bg-red-50' :
                  alert.type === 'warning' ? 'bg-amber-50' : 'bg-blue-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className={`${
                    alert.type === 'danger' ? 'text-red-700' :
                    alert.type === 'warning' ? 'text-amber-700' : 'text-blue-700'
                  }`}>
                    {alert.message}
                  </p>
                  {!alert.acknowledged && (
                    <button
                      onClick={() => onAcknowledgeAlert(alert.id)}
                      className="text-sm font-medium text-gray-600 hover:text-gray-900"
                    >
                      Acknowledge
                    </button>
                  )}
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  {new Date(alert.timestamp).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default WaterQualityMonitor;