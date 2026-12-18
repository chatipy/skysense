import React, { useState, useMemo } from 'react';
import { useStore } from '../store/useStore';
import { getWeatherIcon } from '../lib/utils';
import { format, parseISO } from 'date-fns';
import { motion, AnimatePresence } from 'motion/react';

function getWeatherColor(weatherCode: number): string {
  if (weatherCode === 0 || weatherCode === 1) return 'text-[#FFD166]';
  if (weatherCode === 2 || weatherCode === 3) return 'text-[#A0AAB2]';
  if (weatherCode >= 45 && weatherCode <= 48) return 'text-[#B0C4DE]';
  if (weatherCode >= 51 && weatherCode <= 67) return 'text-[#4FC3F7]';
  if (weatherCode >= 71 && weatherCode <= 77) return 'text-[#E0F7FA]';
  if (weatherCode >= 80 && weatherCode <= 82) return 'text-[#29B6F6]';
  if (weatherCode >= 85 && weatherCode <= 86) return 'text-[#B2EBF2]';
  if (weatherCode >= 95 && weatherCode <= 99) return 'text-[#9C27B0]';
  return 'text-tertiary';
}

function getTempColor(temp: number): string {
  if (temp >= 30) return 'text-[#FF5252]';
  if (temp >= 20) return 'text-[#FF9800]';
  if (temp >= 10) return 'text-[#FFEB3B]';
  if (temp >= 0) return 'text-[#4FC3F7]';
  return 'text-[#B39DDB]';
}

function getUvColor(uv: number): string {
  if (uv >= 8) return 'text-[#FF5252]';
  if (uv >= 6) return 'text-[#FF9800]';
  if (uv >= 3) return 'text-[#FFEB3B]';
  return 'text-[#81C784]';
}

function isRaining(code: number): boolean {
  return (code >= 51 && code <= 67) || (code >= 80 && code <= 82);
}

const RainAnimation = React.memo(() => {
  const drops = useMemo(() => Array.from({ length: 30 }).map(() => ({
    x: Math.random() * 100,
    delay: Math.random() * 1.5,
    duration: 0.5 + Math.random() * 0.3
  })), []);
  
  return (
    <div className="absolute inset-0 pointer-events-none z-0 opacity-40 overflow-hidden rounded-xl">
      {drops.map((drop, i) => (
        <motion.div
          key={i}
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 300, opacity: [0, 1, 0] }}
          transition={{
            duration: drop.duration,
            repeat: Infinity,
            delay: drop.delay,
            ease: "linear",
          }}
          className="absolute w-[2px] h-[20px] bg-gradient-to-b from-transparent to-[#4FC3F7] top-0"
          style={{ left: `${drop.x}%` }}
        />
      ))}
    </div>
  );
});

export function ForecastScreen() {
  const { cities, primaryCityId, dailyForecast, hourlyForecast, currentWeather } = useStore();
  const city = cities.find(c => c.id === primaryCityId) || cities[0];
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  if (!dailyForecast.length) {
    return <div className="flex h-full items-center justify-center text-primary font-headline-md tracking-widest mt-20">No data.</div>;
  }

  return (
    <div className="flex flex-col gap-lg mb-24 md:mb-0 fade-in">
      <div className="mb-md flex justify-between items-end">
        <div>
          <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">7-Day Forecast</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-xs">{city?.name}</p>
        </div>
      </div>

      <div className="flex flex-col gap-md">
        {dailyForecast.map((day, index) => {
          const isExpanded = expandedIndex === index;
          const date = parseISO(day.date);
          const isToday = index === 0;
          const isTomorrow = index === 1;
          const dayName = isToday ? 'Today' : isTomorrow ? 'Tomorrow' : format(date, 'EEE');

          const iconColor = getWeatherColor(day.weatherCode);
          const maxTempColor = getTempColor(day.maxTemp);
          const uvColor = day.uvIndexMax !== undefined ? getUvColor(day.uvIndexMax) : '';

          const isRainingDay = isRaining(day.weatherCode);

          return (
            <motion.article 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
              key={day.date}
              onClick={() => setExpandedIndex(isExpanded ? null : index)}
              className={`relative glass-card rounded-xl p-md flex flex-col gap-sm transition-all cursor-pointer group hover:bg-white/[0.06]`}
            >
              {isRainingDay && isExpanded && <RainAnimation />}
              <div className="relative z-10 flex items-center justify-between gap-1 sm:gap-2">
                <div className="flex flex-col flex-1 min-w-0">
                  <span className="font-body-lg text-body-lg text-on-surface font-semibold truncate">{dayName}</span>
                  {!isToday && !isTomorrow && (
                    <span className="font-data-mono text-[12px] text-on-surface-variant truncate">{format(date, 'MMM dd')}</span>
                  )}
                </div>
                
                <div className="flex items-center justify-center flex-shrink-0 gap-1 sm:gap-sm">
                  <motion.span 
                    animate={isExpanded ? { scale: 1.1, y: -2 } : { scale: 1, y: 0 }}
                    className={`material-symbols-outlined text-[24px] sm:text-[28px] ${iconColor}`} 
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    {getWeatherIcon(day.weatherCode, true)}
                  </motion.span>
                  <span className={`font-data-mono text-[12px] sm:text-data-mono ${day.precipitationSum > 5 ? 'text-primary font-bold' : 'text-on-surface-variant transition-colors'}`}>
                    {day.precipitationSum > 0 ? `${day.precipitationSum}mm` : '0%'}
                  </span>
                </div>
                
                <div className="flex items-center justify-end flex-shrink-0 gap-1 sm:gap-3 font-data-mono text-data-mono">
                  {day.uvIndexMax !== undefined && (
                    <span className={`hidden sm:inline-block ${day.uvIndexMax >= 6 ? 'font-bold' : 'transition-colors'} ${uvColor}`}>
                      UV: {Math.round(day.uvIndexMax)}
                    </span>
                  )}
                  <div className="flex gap-1 sm:gap-2 text-[13px] sm:text-base">
                    <span className={`w-[20px] sm:w-[24px] text-right font-semibold ${maxTempColor}`}>{Math.round(day.maxTemp)}°</span>
                    <span className="text-on-surface-variant w-[20px] sm:w-[24px] text-right">{Math.round(day.minTemp)}°</span>
                  </div>
                  <span className={`material-symbols-outlined text-[20px] sm:text-[24px] text-on-surface-variant transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
                    expand_more
                  </span>
                </div>
              </div>

              {/* Precipitation Bar */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden relative z-10"
                  >
                    <div className="w-full flex items-center gap-sm mt-xs pt-2">
                      <span className="font-label-caps text-label-caps text-on-surface-variant w-10">Precip</span>
                      <div className="flex-grow h-1.5 rounded-full bg-surface-variant overflow-hidden relative">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min(100, day.precipitationSum * 10)}%` }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                          className="absolute h-full rounded-full bg-[#4FC3F7]" 
                        ></motion.div>
                      </div>
                    </div>

                    {/* Expanded Hourly View */}
                    <div className="pt-sm mt-sm border-t border-white/5 flex gap-gutter overflow-x-auto pb-sm no-scrollbar">
                      {(() => {
                        const dayHourly = hourlyForecast.filter(h => h.time.startsWith(day.date));
                        const currentHourStr = currentWeather?.time 
                          ? currentWeather.time.substring(0, 13) + ":00"
                          : format(new Date(), "yyyy-MM-dd'T'HH':00'");
                        const displayHourly = isToday 
                          ? dayHourly.filter(h => h.time >= currentHourStr).slice(0, 12)
                          : dayHourly.filter((_, idx) => idx % 2 === 0).slice(0, 12);
                        
                        if (displayHourly.length === 0) return null;

                        return displayHourly.map((hour, idx) => (
                          <div key={hour.time} className="flex flex-col items-center gap-xs min-w-[60px]">
                            <span className="font-data-mono text-data-mono text-on-surface-variant text-xs">
                              {isToday && idx === 0 ? 'Now' : format(parseISO(hour.time), 'ha')}
                            </span>
                            <span className={`material-symbols-outlined text-lg ${getWeatherColor(hour.weatherCode)}`} style={{ fontVariationSettings: "'FILL' 1" }}>
                              {getWeatherIcon(hour.weatherCode, hour.isDay)}
                            </span>
                            <span className={`font-data-mono text-data-mono ${getTempColor(hour.temperature)}`}>
                              {Math.round(hour.temperature)}°
                            </span>
                          </div>
                        ));
                      })()}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
