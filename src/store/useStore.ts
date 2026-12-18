import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { City, WeatherData, HourlyForecast, DailyForecast, CommuteSettings, OutfitModel, AppNotification } from '../types';

interface AppState {
  cities: City[];
  primaryCityId: string | null;
  currentWeather: WeatherData | null;
  hourlyForecast: HourlyForecast[];
  dailyForecast: DailyForecast[];
  isDay: boolean;
  isLoading: boolean;
  isOffline: boolean;
  error: string | null;
  isPremium: boolean;
  commuteSettings: CommuteSettings;
  notifications: AppNotification[];
  notifiedConditions: string[];
  
  // Actions
  addCity: (city: City) => void;
  removeCity: (id: string) => void;
  setPrimaryCity: (id: string) => void;
  setWeatherData: (data: { current: WeatherData; hourly: HourlyForecast[]; daily: DailyForecast[], isDay: boolean }) => void;
  setLoading: (loading: boolean) => void;
  setOffline: (offline: boolean) => void;
  setError: (error: string | null) => void;
  setCommuteSettings: (settings: Partial<CommuteSettings>) => void;
  togglePremium: () => void;
  addNotification: (notification: Omit<AppNotification, 'id' | 'timestamp' | 'read'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearNotifications: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      cities: [
        { id: '1', name: 'San Francisco, CA', lat: 37.7749, lon: -122.4194, isDefault: true } // Default
      ],
      primaryCityId: '1',
      currentWeather: null,
      hourlyForecast: [],
      dailyForecast: [],
      isDay: true,
      isLoading: false,
      isOffline: !navigator.onLine,
      error: null,
      isPremium: false,
      commuteSettings: {
        departureTime: '08:00',
        alertEnabled: true,
        windSpeedThreshold: 40,
      },
      notifications: [],
      notifiedConditions: [],

      addCity: (city) =>
        set((state) => ({
          cities: [...state.cities, city],
          // If it's the first city, make it primary
          primaryCityId: state.cities.length === 0 ? city.id : state.primaryCityId,
        })),
      removeCity: (id) =>
        set((state) => {
          const newCities = state.cities.filter((c) => c.id !== id);
          return {
            cities: newCities,
            primaryCityId: state.primaryCityId === id ? newCities[0]?.id || null : state.primaryCityId,
          };
        }),
      setPrimaryCity: (id) => set({ primaryCityId: id }),
      setWeatherData: (data) =>
        set({
          currentWeather: data.current,
          hourlyForecast: data.hourly,
          dailyForecast: data.daily,
          isDay: data.isDay,
          error: null,
          isOffline: false,
        }),
      setLoading: (loading) => set({ isLoading: loading }),
      setOffline: (offline) => set({ isOffline: offline }),
      setError: (error) => set({ error }),
      setCommuteSettings: (settings) =>
        set((state) => ({
          commuteSettings: { ...state.commuteSettings, ...settings },
        })),
      togglePremium: () => set((state) => ({ isPremium: !state.isPremium })),
      
      addNotification: (notification) => set((state) => ({
        notifications: [
          {
            ...notification,
            id: crypto.randomUUID(),
            timestamp: new Date().toISOString(),
            read: false,
          },
          ...state.notifications,
        ]
      })),
      markAsRead: (id) => set((state) => ({
        notifications: state.notifications.map(n => n.id === id ? { ...n, read: true } : n)
      })),
      markAllAsRead: () => set((state) => ({
        notifications: state.notifications.map(n => ({ ...n, read: true }))
      })),
      clearNotifications: () => set({ notifications: [] }),
    }),
    {
      name: 'skysense-storage',
      partialize: (state) => ({
        cities: state.cities,
        primaryCityId: state.primaryCityId,
        commuteSettings: state.commuteSettings,
        isPremium: state.isPremium,
        // Cache weather data for offline fallback
        currentWeather: state.currentWeather,
        hourlyForecast: state.hourlyForecast,
        dailyForecast: state.dailyForecast,
        isDay: state.isDay,
        notifications: state.notifications,
        notifiedConditions: state.notifiedConditions
      }),
    }
  )
);
