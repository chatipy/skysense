import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { format, parseISO, setHours, setMinutes, isAfter, isSameDay } from 'date-fns';

export function AlertsScreen() {
  const [mode, setMode] = useState<'car' | 'bus' | 'bike' | 'walk'>('car');
  const { commuteSettings, setCommuteSettings, currentWeather, hourlyForecast, primaryCityId, cities } = useStore();
  
  const city = cities.find(c => c.id === primaryCityId) || cities[0];
  const windThreshold = commuteSettings.windSpeedThreshold || 40;

  // Derive commute alerts
  const alerts = [];
  
  if (currentWeather) {
    if (currentWeather.windSpeed >= windThreshold) {
      alerts.push({
        type: 'Wind',
        title: 'High Wind Warning',
        time: 'Now',
        description: `Wind speeds are currently ${currentWeather.windSpeed} km/h (above your ${windThreshold} km/h threshold). Exercise caution.`,
        color: '#F4D03F'
      });
    }
    if (currentWeather.weatherCode >= 50 && currentWeather.weatherCode <= 69) {
      alerts.push({
        type: 'Rain',
        title: 'Rain Expected',
        time: 'Now',
        description: 'Moderate rainfall expected on your route. Drive carefully.',
        color: '#D0C4E8'
      });
    }
    if (currentWeather.weatherCode >= 70 && currentWeather.weatherCode <= 79) {
       alerts.push({
        type: 'Snow',
        title: 'Snow Expected',
        time: 'Now',
        description: 'Reduced traction expected due to snow.',
        color: '#F4D03F'
      });
    }
  }

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] -mt-4 bg-[#141315] pb-24 md:pb-8 pt-4 px-5 fade-in overflow-y-auto no-scrollbar relative w-full left-0 right-0 max-w-none">
      {/* Header */}
      <header className="flex items-center justify-between mb-6">
        <button className="text-on-surface-variant hover:text-on-surface transition-colors">
          <span className="material-symbols-outlined text-[28px] font-light">arrow_back</span>
        </button>
        <h1 className="text-[22px] font-semibold text-[#D0C4E8] tracking-wide">Commute</h1>
        <button className="text-on-surface-variant hover:text-on-surface transition-colors">
          <span className="material-symbols-outlined text-[28px] font-light">settings</span>
        </button>
      </header>

      <div className="flex flex-col gap-6 max-w-2xl mx-auto w-full">
        {/* Mode Selector */}
        <div className="flex items-center justify-between px-2">
          {(['car', 'bus', 'bike', 'walk'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`flex-1 h-[42px] max-w-[80px] rounded-full flex items-center justify-center transition-all ${
                mode === m 
                  ? 'bg-[#D0C4E8]/15 text-[#D0C4E8]' 
                  : 'text-on-surface-variant hover:bg-white/5'
              }`}
            >
              <span className="material-symbols-outlined text-[26px]" style={{ fontVariationSettings: "'wght' 300" }}>
                {m === 'car' ? 'directions_car' : m === 'bus' ? 'directions_bus' : m === 'bike' ? 'pedal_bike' : 'directions_walk'}
              </span>
            </button>
          ))}
        </div>

        {/* Route Info */}
        <div className="flex items-start justify-between px-1">
          <div className="flex flex-col">
            <h2 className="text-[28px] text-on-surface font-medium leading-tight">Home to Office</h2>
             {city && <p className="text-on-surface-variant text-[15px] mt-1.5 font-medium">Near {city.name}</p>}
          </div>
          <div className="flex flex-col items-end">
            <h2 className="text-[34px] font-semibold text-[#D0C4E8] leading-tight flex items-baseline gap-1">32 <span className="text-[24px]">min</span></h2>
            {alerts.length > 0 ? (
              <p className="text-[#F4D03F] text-[11px] font-bold tracking-widest mt-1.5">ALERTS ACTIVE</p>
            ) : (
              <p className="text-[#a0e8c4] text-[11px] font-bold tracking-widest mt-1.5">CLEAR ROUTE</p>
            )}
          </div>
        </div>

        {/* Advisory Card */}
        {alerts.length > 0 && (
          <div className={`${alerts[0].color === '#F4D03F' ? 'bg-[#F4D03F]/[0.08] border-[#F4D03F]/20' : 'bg-[#D0C4E8]/[0.08] border-[#D0C4E8]/20'} border rounded-2xl p-5 flex items-start gap-4`}>
            <div className={`${alerts[0].color === '#F4D03F' ? 'bg-[#F4D03F]/20' : 'bg-[#D0C4E8]/20'} w-10 h-10 rounded-full flex items-center justify-center shrink-0`}>
              <span className={`${alerts[0].color === '#F4D03F' ? 'text-[#F4D03F]' : 'text-[#D0C4E8]'} material-symbols-outlined text-[22px]`} style={{ fontVariationSettings: "'FILL' 1" }}>lightbulb</span>
            </div>
            <div className="flex flex-col mt-0.5">
              <h3 className="text-[#EBEBF5] font-medium text-[17px]">Consider leaving early</h3>
              <p className="text-on-surface-variant text-[15px] mt-1.5 leading-relaxed">{alerts[0].description}</p>
            </div>
          </div>
        )}

        {/* Map Image */}
        <div className="w-full h-[260px] rounded-3xl overflow-hidden relative border border-white/10 shadow-lg bg-[#1C1F22]">
           {/* Dark Mode OSM Map Iframe */}
           {city && (
             <iframe 
               title="Commute Route Map"
               width="100%" 
               height="100%" 
               frameBorder="0" 
               scrolling="no" 
               marginHeight={0} 
               marginWidth={0} 
               src={`https://www.openstreetmap.org/export/embed.html?bbox=${city.lon - 0.1}%2C${city.lat - 0.1}%2C${city.lon + 0.1}%2C${city.lat + 0.1}&layer=mapnik`}
               style={{ filter: 'invert(100%) hue-rotate(180deg) brightness(85%) contrast(110%) saturate(80%)' }}
               className="scale-[1.02]"
             ></iframe>
           )}
           <div className="absolute inset-0 bg-[#141315]/20 pointer-events-none"></div>
           
           {/* Weather Badge */}
           {currentWeather && (
             <div className="absolute top-4 right-4 bg-[#2A2B30]/90 backdrop-blur-md rounded-[14px] px-3.5 py-2 flex items-center gap-2 border border-white/10 shadow-xl">
               <span className="material-symbols-outlined text-white text-[20px]" style={{ fontVariationSettings: "'wght' 300" }}>
                  {currentWeather.precipitationProbability > 20 ? 'rainy' : 'cloud'}
               </span>
               <span className="text-white font-medium text-[14px]">{currentWeather.precipitationProbability}% Precip</span>
             </div>
           )}
        </div>

        {/* Threshold Setting */}
        <div className="mt-2 px-1">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-on-surface-variant/70 text-[11px] font-bold tracking-widest uppercase">Wind Alert Threshold</h3>
            <span className="text-[#D0C4E8] text-[13px] font-medium">{windThreshold} km/h</span>
          </div>
          <input 
            type="range" 
            min="10" 
            max="120" 
            step="5"
            value={windThreshold}
            onChange={(e) => setCommuteSettings({ windSpeedThreshold: parseInt(e.target.value) })}
            className="w-full accent-[#D0C4E8] h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        {/* Route Alerts */}
        {alerts.length > 0 && (
          <div className="mt-4 px-1">
            <h3 className="text-on-surface-variant/70 text-[11px] font-bold tracking-widest uppercase mb-6">ROUTE ALERTS</h3>
            
            <div className="flex flex-col relative pl-2 pb-6">
              {/* Timeline Line */}
              {alerts.length > 1 && (
                <div className="absolute left-[13px] top-4 bottom-8 w-px border-l-[1.5px] border-dashed border-white/10"></div>
              )}
              
              {alerts.map((alert, idx) => (
                <div key={idx} className={`flex items-start gap-6 relative ${idx < alerts.length - 1 ? 'mb-10' : ''}`}>
                  <div className={`w-[11px] h-[11px] rounded-full mt-1.5 relative z-10 shadow-[0_0_0_8px_#141315]`} style={{ backgroundColor: alert.color }}></div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <h4 className="text-on-surface text-[18px] font-medium">{alert.title}</h4>
                      <span className="text-[13px] font-medium" style={{ color: alert.color }}>{alert.time}</span>
                    </div>
                    <p className="text-on-surface-variant text-[15px] mt-2 leading-relaxed pr-4">
                      {alert.description}
                    </p>
                  </div>
                </div>
              ))}
              
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
