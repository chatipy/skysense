import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';
import { NotificationDropdown } from './NotificationDropdown';

export function TopNav() {
  const { cities, primaryCityId, notifications } = useStore();
  const location = useLocation();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const primaryCity = cities.find(c => c.id === primaryCityId) || cities[0];
  const currentPath = location.pathname;

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <>
      {/* Desktop TopNav */}
      <header className="hidden md:flex fixed top-0 w-full z-50 bg-surface/10 backdrop-blur-[20px] justify-between items-center px-margin-desktop h-16 border-b border-white/10 transition-colors">
        <Link to="/search" className="flex items-center gap-sm text-primary hover:bg-white/5 transition-colors p-2 rounded-lg cursor-pointer">
          <img src={`${import.meta.env.BASE_URL}skysense-logo.png`} alt="SkySense logo" className="h-9 w-9 rounded-xl object-cover shadow-[0_6px_18px_rgba(8,53,145,0.35)]" />
          <span className="font-headline-md text-headline-md tracking-tight">SkySense</span>
        </Link>
        <nav className="flex gap-lg">
          <NavLink to="/" currentPath={currentPath}>Home</NavLink>
          <NavLink to="/forecast" currentPath={currentPath}>Forecast</NavLink>
          <NavLink to="/outfits" currentPath={currentPath}>Outfits</NavLink>
          <NavLink to="/alerts" currentPath={currentPath}>Route</NavLink>
        </nav>
        <button 
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="text-primary hover:bg-white/5 transition-colors p-2 rounded-full relative"
        >
          <span className="material-symbols-outlined">notifications</span>
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 bg-error text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
              {unreadCount}
            </span>
          )}
        </button>
      </header>

      {/* Mobile TopNav */}
      <header className="flex md:hidden fixed top-0 w-full z-50 bg-surface/10 backdrop-blur-[20px] justify-between items-center px-margin-mobile h-16 border-b border-white/10">
        <Link to="/search" className="text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center p-xs active:scale-95 duration-200">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>location_on</span>
        </Link>
        <Link to="/" className="flex items-center gap-2 min-w-0">
          <img src={`${import.meta.env.BASE_URL}skysense-logo.png`} alt="SkySense logo" className="h-8 w-8 rounded-lg object-cover shadow-[0_6px_18px_rgba(8,53,145,0.35)]" />
          <h1 className="font-headline-md text-headline-md text-primary tracking-tight font-bold">SkySense</h1>
        </Link>
        <button 
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center p-xs active:scale-95 duration-200 relative"
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>notifications</span>
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 bg-error text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
              {unreadCount}
            </span>
          )}
        </button>
      </header>

      <NotificationDropdown isOpen={isDropdownOpen} onClose={() => setIsDropdownOpen(false)} />
    </>
  );
}

function NavLink({ to, children, currentPath }: { to: string; children: React.ReactNode; currentPath: string }) {
  const isActive = currentPath === to;
  return (
    <Link
      to={to}
      className={cn(
        "transition-colors px-4 py-2 rounded-full font-body-md text-body-md",
        isActive ? "text-primary font-bold bg-white/5" : "text-on-surface-variant hover:text-primary hover:bg-white/5"
      )}
    >
      {children}
    </Link>
  );
}
