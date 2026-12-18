import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';

const TIMEZONES = [
  { label: 'Local', value: 'local' },
  { label: 'ET (EST/EDT)', value: 'America/New_York' },
  { label: 'UTC', value: 'UTC' },
  { label: 'GMT', value: 'Europe/London' }
];

export function Clock() {
  const [realTime, setRealTime] = useState(new Date());
  const [selectedTz, setSelectedTz] = useState('local');

  useEffect(() => {
    const timer = setInterval(() => setRealTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Compute timezone-adjusted time
  const time = selectedTz === 'local' 
    ? realTime 
    : new Date(realTime.toLocaleString('en-US', { timeZone: selectedTz }));

  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours();

  const secondDegrees = seconds * 6; // 360 / 60
  const minuteDegrees = minutes * 6 + seconds * 0.1;
  const hourDegrees = (hours % 12) * 30 + minutes * 0.5;

  let tzLabel = '';
  if (selectedTz === 'local') {
    tzLabel = Intl.DateTimeFormat('en-US', { timeZoneName: 'short' }).format(realTime).split(' ').pop() || '';
  } else {
    tzLabel = Intl.DateTimeFormat('en-US', { timeZoneName: 'short', timeZone: selectedTz }).format(realTime).split(' ').pop() || '';
  }

  return (
    <div className="flex flex-col items-center justify-center p-2 relative group">
      
      {/* Timezone Switcher */}
      <div className="absolute -top-3 md:-top-4 left-1/2 -translate-x-1/2 z-50 opacity-0 group-hover:opacity-100 transition-opacity">
        <select 
          value={selectedTz}
          onChange={(e) => setSelectedTz(e.target.value)}
          className="bg-[#e0e5ec] dark:bg-[#1a1b1e] border border-white/20 dark:border-white/5 shadow-md rounded-full px-2 py-0.5 text-[10px] uppercase font-bold text-[#4FC3F7] outline-none cursor-pointer appearance-none text-center min-w-[80px]"
        >
          {TIMEZONES.map(tz => (
            <option key={tz.value} value={tz.value} className="bg-[#1C1F22] text-white">
              {tz.label}
            </option>
          ))}
        </select>
        <span className="material-symbols-outlined absolute right-1.5 top-1/2 -translate-y-1/2 text-[10px] text-[#4FC3F7] pointer-events-none">expand_more</span>
      </div>

      {/* 3D Analog Clock */}
      <div 
        className="relative w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center bg-[#e0e5ec] dark:bg-[#1a1b1e] mb-2 border-[3px] border-white/50 dark:border-white/5"
        style={{
          boxShadow: '7px 7px 12px rgba(163,177,198,0.6), -7px -7px 12px rgba(255,255,255, 0.5), inset 2px 2px 4px rgba(163,177,198,0.2), inset -2px -2px 4px rgba(255,255,255, 0.2)'
        }}
      >
        {/* Clock Numbers */}
        {[...Array(12)].map((_, i) => {
          const num = i + 1;
          const angle = (num * 30 - 90) * (Math.PI / 180);
          const radius = 32; // Scaled down
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;

          return (
            <span
              key={num}
              className="absolute text-[8px] md:text-[10px] font-bold text-black/40 dark:text-white/40 drop-shadow-sm"
              style={{
                transform: `translate(${x}px, ${y}px)`,
              }}
            >
              {num}
            </span>
          );
        })}

        {/* Hour Hand */}
        <div
          className="absolute w-1 bg-[#4a4a4a] dark:bg-[#c0c0c0] rounded-full origin-bottom z-10 drop-shadow-md"
          style={{
            height: '25%',
            bottom: '50%',
            transform: `rotate(${hourDegrees}deg)`,
          }}
        />

        {/* Minute Hand */}
        <div
          className="absolute w-0.5 bg-[#6b6b6b] dark:bg-[#a0a0a0] rounded-full origin-bottom z-20 drop-shadow-md"
          style={{
            height: '35%',
            bottom: '50%',
            transform: `rotate(${minuteDegrees}deg)`,
          }}
        />

        {/* Second Hand */}
        <div
          className="absolute w-[1px] bg-[#FF4C4C] rounded-full origin-[center_75%] z-30 drop-shadow-sm"
          style={{
            height: '45%',
            bottom: '25%',
            transform: `rotate(${secondDegrees}deg)`,
          }}
        />

        {/* Center Dot */}
        <div className="absolute w-1.5 h-1.5 bg-[#FF4C4C] rounded-full z-40 shadow-[0_2px_4px_rgba(0,0,0,0.3)] border border-[#e0e5ec] dark:border-[#1a1b1e]" />
      </div>

      {/* Digital Clock */}
      <div className="flex items-baseline gap-1 mb-0.5">
        <span className="text-xl md:text-2xl font-bold text-[#4a4a4a] dark:text-[#EBEBF5] tracking-tight font-data-mono drop-shadow-sm">
          {format(time, 'h:mm:ss')}
        </span>
        <span className="text-sm md:text-base font-bold text-[#4a4a4a] dark:text-[#EBEBF5] tracking-tight font-data-mono drop-shadow-sm">
          {format(time, 'a').toLowerCase()}
        </span>
        <span className="text-[10px] md:text-xs font-bold text-[#4FC3F7] uppercase ml-0.5 drop-shadow-sm">
          {tzLabel}
        </span>
      </div>

      {/* Date */}
      <div className="text-[10px] md:text-xs text-[#6b6b6b] dark:text-[#8e8e93] font-medium font-body-lg">
        {format(time, 'EEEE, MMM d')}
      </div>
    </div>
  );
}
