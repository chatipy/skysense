import React, { useEffect, useRef } from 'react';
import { useStore } from '../store/useStore';

export function NotificationManager() {
  const { currentWeather, addNotification, notifiedConditions } = useStore();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) {
      // Use a free short notification chime
      audioRef.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
      audioRef.current.volume = 0.5;
    }
  }, []);

  useEffect(() => {
    if (!currentWeather) return;

    const code = currentWeather.weatherCode;
    const temp = currentWeather.temperature;
    
    // Use the current date string to only alert once per condition per day
    const todayStr = new Date().toISOString().split('T')[0];
    
    let alertType: string | null = null;
    let title = '';
    let message = '';

    // Check for Thunderstorm (95, 96, 99)
    if (code >= 95 && code <= 99) {
      alertType = `thunderstorm-${todayStr}`;
      title = 'Thunderstorm Alert ⛈️';
      message = 'A thunderstorm is happening or imminent in your primary location.';
    } 
    // Check for Snow (71-77, 85-86)
    else if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) {
      alertType = `snow-${todayStr}`;
      title = 'Snow Alert ❄️';
      message = 'Snowing conditions detected. Drive safely!';
    }
    // Check for Rain/Heavy Rain (51-67, 80-82)
    else if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
      alertType = `rain-${todayStr}`;
      title = 'Rain Alert 🌧️';
      message = 'It is currently raining. Don\'t forget your umbrella!';
    }
    // Check for Extreme Heat (temp >= 35C)
    else if (temp >= 35) {
      alertType = `heat-${todayStr}`;
      title = 'Extreme Heat Warning 🌡️';
      message = `Temperature is ${Math.round(temp)}°C. Stay hydrated and avoid direct sun.`;
    }

    if (alertType && !notifiedConditions.includes(alertType)) {
      // Trigger notification
      addNotification({
        title,
        message,
        type: 'alert'
      });
      
      // Save to notified conditions to prevent spam
      useStore.setState((state) => {
        // Keep only the last 20 conditions to prevent endless array growth
        const recentConditions = [...state.notifiedConditions, alertType!].slice(-20);
        return { notifiedConditions: recentConditions };
      });
      
      // Play sound
      if (audioRef.current) {
        audioRef.current.play().catch(e => {
          console.log('Audio autoplay prevented by browser. User interaction needed first.', e);
        });
      }
    }
  }, [currentWeather, addNotification, notifiedConditions]);

  return null;
}
