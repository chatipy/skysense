import React, { useState, useEffect } from 'react';
import { useStore } from '../store/useStore';
import { getWeatherDescription, getWeatherIcon } from '../lib/utils';
import { format, parseISO } from 'date-fns';
import Lottie from 'lottie-react';
import { Link } from 'react-router-dom';
import { Clock } from '../components/Clock';

import clearDayAnim from '@meteocons/lottie/fill/clear-day.json';
import clearNightAnim from '@meteocons/lottie/fill/clear-night.json';
import cloudyAnim from '@meteocons/lottie/fill/cloudy.json';
import partlyCloudyDayAnim from '@meteocons/lottie/fill/partly-cloudy-day.json';
import rainAnim from '@meteocons/lottie/fill/rain.json';
import snowAnim from '@meteocons/lottie/fill/snow.json';
import thunderstormAnim from '@meteocons/lottie/fill/thunderstorms-extreme-rain.json';

const LOTTIE_DATA: Record<string, any> = {
  clear_day: clearDayAnim,
  clear_night: clearNightAnim,
  cloudy: cloudyAnim,
  partly_cloudy_day: partlyCloudyDayAnim,
  rain: rainAnim,
  snow: snowAnim,
  thunderstorm: thunderstormAnim,
};

function WeatherLottie({ weatherCode, isDay }: { weatherCode: number, isDay: boolean }) {
  const [animationData, setAnimationData] = useState<any>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let type = 'cloudy';
    if (weatherCode === 0) {
      type = isDay ? 'clear_day' : 'clear_night';
    } else if (weatherCode >= 1 && weatherCode <= 3) {
      type = weatherCode === 1 ? 'partly_cloudy_day' : 'cloudy';
    } else if ((weatherCode >= 50 && weatherCode <= 69) || (weatherCode >= 80 && weatherCode <= 84)) {
      type = 'rain';
    } else if ((weatherCode >= 70 && weatherCode <= 79) || (weatherCode >= 85 && weatherCode <= 86)) {
      type = 'snow';
    } else if (weatherCode >= 95) {
      type = 'thunderstorm';
    }

    try {
      setAnimationData(LOTTIE_DATA[type]);
      setError(false);
    } catch (err) {
      console.error('Failed to load Lottie animation:', err);
      setError(true);
    }
  }, [weatherCode, isDay]);

  if (error || !animationData) {
    return (
      <span className="material-symbols-outlined text-[64px] md:text-[80px] text-tertiary-fixed my-2" style={{ fontVariationSettings: "'FILL' 0" }}>
        {getWeatherIcon(weatherCode, isDay)}
      </span>
    );
  }

  return (
    <div className="w-[120px] h-[120px] md:w-[150px] md:h-[150px] flex items-center justify-center -my-4 relative z-10">
      <Lottie animationData={animationData} loop={true} />
    </div>
  );
}

export function HomeScreen() {
  const { cities, primaryCityId, currentWeather, hourlyForecast, isDay, isLoading, error } = useStore();
  const city = cities.find(c => c.id === primaryCityId) || cities[0];

  const getDynamicBgUrl = () => {
    const cityName = city?.name ? city.name.split(',')[0].replace(/\s+/g, '').toLowerCase() : 'city';
    let weatherKeyword = 'weather';
    const code = currentWeather?.weatherCode || 0;
    
    if (code === 0 || code === 1) weatherKeyword = 'sun,sky';
    else if (code >= 2 && code <= 3) weatherKeyword = 'cloud,sky';
    else if ((code >= 50 && code <= 69) || (code >= 80 && code <= 99)) weatherKeyword = 'rain,city';
    else weatherKeyword = 'snow,winter';

    return `https://loremflickr.com/1024/768/${cityName},${weatherKeyword}/all`;
  };

  if (isLoading && !currentWeather) {
    return <div className="flex h-full items-center justify-center text-primary font-headline-md tracking-widest mt-20">Loading...</div>;
  }

  if (error && !currentWeather) {
    return (
      <div className="flex flex-col items-center justify-center mt-20 gap-4">
        <span className="material-symbols-outlined text-error text-6xl">cloud_off</span>
        <p className="text-error font-body-lg text-center max-w-sm">{error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="bg-primary text-on-primary px-4 py-2 rounded-lg mt-4 font-label-caps tracking-widest"
        >
          RETRY
        </button>
      </div>
    );
  }

  if (!currentWeather) return null;

  return (
    <div className="flex flex-col gap-lg md:grid md:grid-cols-12 md:gap-gutter fade-in h-full">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-lg md:col-span-12">
        <Link to="/search" className="flex items-center gap-sm text-primary mb-sm hover:opacity-80 transition-opacity cursor-pointer">
          <span className="material-symbols-outlined text-body-md" style={{ fontVariationSettings: "'FILL' 1" }}>near_me</span>
          <span className="font-data-mono text-data-mono uppercase tracking-widest text-on-surface-variant decoration-dashed underline-offset-4 hover:underline">
            {city?.name || 'San Francisco, CA'}
          </span>
          <div className="flex items-center gap-0.5 text-on-surface-variant opacity-80">
            <span className="material-symbols-outlined text-[16px]">edit</span>
            <span className="text-[12px] font-data-mono">/</span>
            <span className="material-symbols-outlined text-[16px]">search</span>
          </div>
        </Link>
        
        <div className="flex items-baseline justify-center gap-3 my-md">
          <h2 className="font-display-temp text-display-temp text-on-surface leading-none tracking-tighter drop-shadow-2xl">
            {Math.round(currentWeather.temperature)}<span className="text-4xl md:text-6xl align-top text-primary/80">°C</span>
          </h2>
          <span className="text-3xl md:text-4xl text-on-surface-variant opacity-50 font-light">|</span>
          <h2 className="text-5xl md:text-7xl text-on-surface-variant leading-none tracking-tighter font-display-temp drop-shadow-xl">
            {Math.round(currentWeather.temperature * 9/5 + 32)}<span className="text-2xl md:text-4xl align-top opacity-70">°F</span>
          </h2>
        </div>
        
        <div className="flex flex-col items-center gap-xs">
          <div className="flex flex-row items-center justify-center gap-8 md:gap-16">
            <Clock />
            <WeatherLottie weatherCode={currentWeather.weatherCode} isDay={isDay} />
          </div>
          <p className="font-headline-md text-headline-md text-on-surface-variant mt-sm">
            {getWeatherDescription(currentWeather.weatherCode)}
          </p>
          <div className="flex gap-md font-data-mono text-data-mono text-outline mt-xs">
            <span>Precip: {currentWeather.precipitationProbability}%</span>
            <span>UV: {Math.round(currentWeather.uvIndex)}</span>
          </div>
        </div>
      </section>

      {/* Combined Insight & Hourly Forecast Section with 3D Background */}
      <section className="md:col-span-12 w-full mt-sm relative rounded-t-3xl overflow-hidden shadow-2xl pt-8 pb-32 -mb-[100px] -mx-4 px-4 md:-mx-8 md:px-8 flex flex-col gap-8">
        {/* Dynamic 3D Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 z-0"
          style={{ backgroundImage: `url('${getDynamicBgUrl()}')` }}
        />
        {/* Dark overlay for legibility */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] z-0" />

        {/* AI Insight Card */}
        <div className="relative z-10 max-w-2xl mx-auto w-full">
          <div className="glass-card rounded-xl p-md relative overflow-hidden group bg-white/10 dark:bg-black/20 backdrop-blur-md border border-white/10">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#4FC3F7]/20 rounded-full blur-2xl pointer-events-none group-hover:bg-[#4FC3F7]/30 transition-all duration-700"></div>
            <div className="flex items-start gap-md relative z-10">
              <div className="bg-[#4FC3F7]/20 p-sm rounded-lg border border-[#4FC3F7]/30 flex-shrink-0">
                <span className="material-symbols-outlined text-[#4FC3F7]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
              </div>
              <div>
                <h3 className="font-label-caps text-label-caps text-[#4FC3F7] mb-xs uppercase tracking-widest drop-shadow-md">Intelligence Insight</h3>
                <p className="font-body-lg text-body-lg text-white leading-relaxed drop-shadow-sm">
                  {currentWeather.precipitationProbability > 50 
                    ? 'High chance of rain today. Ensure you carry an umbrella.' 
                    : currentWeather.uvIndex > 6
                    ? 'High UV Index detected. Wear sunscreen and sunglasses.'
                    : 'Clear conditions expected. Good day for outdoor activities.'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Hourly Forecast */}
        <div className="w-full max-w-4xl mx-auto">
          <div className="relative z-10 flex justify-between items-end mb-md px-2 md:px-0">
            <h3 className="font-headline-md text-headline-md text-white drop-shadow-md">Today</h3>
            <span className="font-data-mono text-data-mono text-white/80 drop-shadow-md">{format(new Date(), 'MMM dd')}</span>
          </div>
          
          <div className="relative z-10 flex gap-sm overflow-x-auto snap-x snap-mandatory no-scrollbar pb-sm px-2 md:px-0">
          {(() => {
            const currentHourStr = currentWeather?.time 
              ? currentWeather.time.substring(0, 13) + ":00"
              : format(new Date(), "yyyy-MM-dd'T'HH':00'");
            const startIndex = Math.max(0, hourlyForecast.findIndex(h => h.time >= currentHourStr));
            const displayHourly = hourlyForecast.slice(startIndex, startIndex + 12);
            
            return displayHourly.map((hour, index) => {
              const time = parseISO(hour.time);
              const isNow = index === 0;
              return (
                <div 
                  key={hour.time}
                  className={`glass-card rounded-xl p-md flex flex-col items-center justify-between min-w-[80px] h-[120px] snap-start relative overflow-hidden bg-white/10 dark:bg-black/20 backdrop-blur-md border ${isNow ? 'border-[#4FC3F7]/50 shadow-[0_0_15px_rgba(79,195,247,0.3)]' : 'border-white/10 dark:border-white/5'}`}
                >
                  {hour.precipitationProbability > 40 && (
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#4FC3F7]/20 opacity-50 pointer-events-none"></div>
                  )}
                  
                  <span className={`font-data-mono text-data-mono z-10 drop-shadow-md ${isNow ? 'text-[#4FC3F7] font-bold' : 'text-white/80'}`}>
                    {isNow ? 'Now' : format(time, 'h a')}
                  </span>
                  
                  <span 
                    className={`material-symbols-outlined z-10 drop-shadow-md ${isDay ? 'text-[#FFD54F]' : 'text-white'}`} 
                    style={{ fontVariationSettings: isNow ? "'FILL' 1" : "'FILL' 0" }}
                  >
                    {getWeatherIcon(hour.weatherCode, hour.isDay)}
                  </span>
                  
                  <span className="font-body-lg text-body-lg text-white font-medium z-10 drop-shadow-md">
                    {Math.round(hour.temperature)}°
                  </span>
                </div>
              );
            });
          })()}
          </div>
        </div>
      </section>
    </div>
  );
}
