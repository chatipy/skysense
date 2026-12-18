/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Capacitor } from '@capacitor/core';
import { App as CapacitorApp } from '@capacitor/app';
import { BrowserRouter, HashRouter, Route, Routes, useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { Layout } from './components/Layout';
import { HomeScreen } from './screens/HomeScreen';
import { ForecastScreen } from './screens/ForecastScreen';
import { OutfitScreen } from './screens/OutfitScreen';
import { AlertsScreen } from './screens/AlertsScreen';
import { SearchScreen } from './screens/SearchScreen';

function BackButtonHandler() {
  const navigate = useNavigate();
  const location = useLocation();
  const locationRef = useRef(location);

  useEffect(() => {
    locationRef.current = location;
  }, [location]);

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    let listenerHandle: any = null;

    const setupListener = async () => {
      listenerHandle = await CapacitorApp.addListener('backButton', () => {
        if (locationRef.current.pathname === '/') {
          CapacitorApp.exitApp();
        } else {
          navigate(-1);
        }
      });
    };

    setupListener();

    return () => {
      if (listenerHandle) {
        listenerHandle.remove();
      }
    };
  }, [navigate]);

  return null;
}

export default function App() {
  const isNative = Capacitor.isNativePlatform();
  const routes = (
    <>
      <BackButtonHandler />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomeScreen />} />
          <Route path="forecast" element={<ForecastScreen />} />
          <Route path="outfits" element={<OutfitScreen />} />
          <Route path="alerts" element={<AlertsScreen />} />
          <Route path="search" element={<SearchScreen />} />
        </Route>
      </Routes>
    </>
  );

  return isNative ? (
    <HashRouter>{routes}</HashRouter>
  ) : (
    <BrowserRouter basename={import.meta.env.BASE_URL}>{routes}</BrowserRouter>
  );
}
