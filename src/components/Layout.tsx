import React, { useEffect } from 'react';
import { TopNav } from './TopNav';
import { BottomNav } from './BottomNav';
import { Outlet, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';
import { useStore } from '../store/useStore';
import { fetchWeather } from '../services/weatherApi';
import { NotificationManager } from './NotificationManager';

export function Layout() {
  const { cities, primaryCityId, setWeatherData, setLoading, setError, isDay, error, currentWeather, isOffline, setOffline } = useStore();
  const location = useLocation();

  useEffect(() => {
    function handleOnline() {
      setOffline(false);
      loadWeather();
    }
    
    function handleOffline() {
      setOffline(true);
    }

    async function loadWeather() {
      if (!navigator.onLine) {
        setOffline(true);
        return;
      }
      
      const city = cities.find(c => c.id === primaryCityId) || cities[0];
      if (!city) return;
      
      setLoading(true);
      try {
        const data = await fetchWeather(city.lat, city.lon);
        setWeatherData(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch weather');
      } finally {
        setLoading(false);
      }
    }
    
    loadWeather();
    
    // Refresh on network reconnect
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    // Refresh every 15 minutes
    const interval = setInterval(loadWeather, 15 * 60 * 1000);
    return () => {
      clearInterval(interval);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [cities, primaryCityId, setWeatherData, setLoading, setError, setOffline]);

  // Determine background class based on route and time of day
  const getAtmosphereClass = () => {
    if (location.pathname === '/farm') return 'bg-atmosphere-farm';
    // Add logic here for different gradients based on weather if desired
    return isDay ? 'bg-atmosphere' : 'bg-[#141315]';
  };

  const showOfflineBadge = isOffline || (error && error.includes('Failed to fetch'));

  return (
    <div className={cn("min-h-screen bg-background relative", getAtmosphereClass())}>
      <NotificationManager />
      <TopNav />
      {showOfflineBadge && currentWeather && (
        <div className="fixed top-16 w-full z-40 bg-error-container/80 backdrop-blur-xl border-b border-error/20 py-2 flex items-center justify-center gap-2 text-error font-data-mono text-sm shadow-md animate-in slide-in-from-top-4">
          <span className="material-symbols-outlined text-[16px]">wifi_off</span>
          <span>Offline mode. Viewing cached data from Hive.</span>
        </div>
      )}
      <main className="pt-[80px] pb-[100px] md:pt-[100px] px-margin-mobile md:px-margin-desktop max-w-[1440px] mx-auto min-h-screen">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}
