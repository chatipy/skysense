export interface WeatherData {
  time?: string;
  temperature: number;
  humidity: number;
  windSpeed: number;
  precipitationProbability: number;
  uvIndex: number;
  weatherCode: number;
}

export interface HourlyForecast {
  time: string;
  temperature: number;
  precipitationProbability: number;
  weatherCode: number;
  isDay: boolean;
}

export interface DailyForecast {
  date: string;
  maxTemp: number;
  minTemp: number;
  precipitationSum: number;
  weatherCode: number;
  uvIndexMax: number;
}

export interface City {
  id: string;
  name: string;
  lat: number;
  lon: number;
  isDefault: boolean;
}

export interface CommuteSettings {
  departureTime: string;
  alertEnabled: boolean;
  windSpeedThreshold: number;
}

export interface OutfitItem {
  id: string;
  name: string;
  type: string;
  reason: string;
  imageUrl?: string;
  icon?: string;
}

export interface OutfitModel {
  items: OutfitItem[];
  style: 'Casual' | 'Formal' | 'Sporty' | 'Smart Casual' | 'Rainy Day Casual' | 'Sporty Active';
  weatherDesc: string;
  title: string;
  description: string;
  imageUrl?: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'alert' | 'info';
}
