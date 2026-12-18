import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';

export function BottomNav() {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <nav className="md:hidden flex justify-around items-center h-20 px-2 pb-safe w-full fixed bottom-0 z-50 rounded-t-xl bg-surface/10 backdrop-blur-[40px] border-t border-white/10 transition-colors">
      <NavItem to="/" icon="home_app_logo" label="Home" currentPath={currentPath} />
      <NavItem to="/forecast" icon="calendar_month" label="Forecast" currentPath={currentPath} />
      <NavItem to="/outfits" icon="checkroom" label="Outfits" currentPath={currentPath} />
      <NavItem to="/alerts" icon="notifications_active" label="Route" currentPath={currentPath} />
    </nav>
  );
}

function NavItem({ to, icon, label, currentPath }: { to: string; icon: string; label: string; currentPath: string }) {
  const isActive = currentPath === to;
  return (
    <Link
      to={to}
      className={cn(
        "flex flex-col items-center justify-center transition-all w-16 group gap-1",
        isActive ? "text-primary font-bold scale-90 duration-300" : "text-on-surface-variant/60 hover:text-primary/80"
      )}
    >
      <span 
        className={cn("material-symbols-outlined text-[24px] mb-1", !isActive && "group-hover:scale-110 transition-transform")}
        style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
      >
        {icon}
      </span>
      <span className="font-label-caps text-label-caps">{label}</span>
    </Link>
  );
}
