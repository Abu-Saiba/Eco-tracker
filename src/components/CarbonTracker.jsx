import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Car, Home, Utensils, Zap } from 'lucide-react';

export default function CarbonTracker({ footprint, setFootprint, onSave }) {
  const data = [
    { name: 'Transport', value: footprint.transportation, fill: '#ef4444' },
    { name: 'Housing', value: footprint.housing, fill: '#f59e0b' },
    { name: 'Food', value: footprint.food, fill: '#10b981' },
    { name: 'Energy', value: footprint.energy, fill: '#3b82f6' },
  ];

  const totalFootprint = Object.values(footprint).reduce((a, b) => a + b, 0);

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 max-w-4xl mx-auto -mt-20 relative z-10">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Your Carbon Footprint</h2>
        <div className="text-right">
          <div className="text-sm text-gray-500">Total Footprint</div>
          <div className="text-2xl font-bold text-emerald-600">{totalFootprint.toFixed(1)} tons CO₂</div>
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-8">
        {/* Chart Container */}
        <div className="h-80 min-h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis label={{ value: 'Tons CO₂', angle: -90 }} />
              <Tooltip />
              <Bar dataKey="value" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        {/* Controls */}
        <div className="space-y-6">
          <CarbonSlider 
            icon={<Car />}
            label="Transportation"
            value={footprint.transportation}
            onChange={(val) => setFootprint({...footprint, transportation: val})}
          />
          <CarbonSlider 
            icon={<Home />}
            label="Housing"
            value={footprint.housing}
            onChange={(val) => setFootprint({...footprint, housing: val})}
          />
          <CarbonSlider 
            icon={<Utensils />}
            label="Food"
            value={footprint.food}
            onChange={(val) => setFootprint({...footprint, food: val})}
          />
          <CarbonSlider 
            icon={<Zap />}
            label="Energy"
            value={footprint.energy}
            onChange={(val) => setFootprint({...footprint, energy: val})}
          />
          
          {/* SAVE BUTTON */}
          <button 
            onClick={onSave}
            className="w-full bg-emerald-600 text-white py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors flex items-center justify-center space-x-2 mt-4"
          >
            <span>Save to Leaderboard</span>
            <span>🏆</span>
          </button>
        </div>
      </div>
    </div>
  );
}

const CarbonSlider = ({ icon, label, value, onChange }) => (
  <div className="space-y-3">
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-2">
        <span className="text-gray-600">{icon}</span>
        <span className="font-medium">{label}</span>
      </div>
      <span className="text-lg font-bold text-emerald-600">{value} tons</span>
    </div>
    <input
      type="range"
      min="0"
      max="5"
      step="0.1"
      value={value}
      onChange={(e) => onChange(parseFloat(e.target.value))}
      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
    />
  </div>
);