import React, { useState, useEffect } from 'react';
import { useStore } from '../store/useStore';
import { searchCity } from '../services/weatherApi';
import { useNavigate } from 'react-router-dom';

export function SearchScreen() {
  const { cities, addCity, removeCity, setPrimaryCity, isPremium } = useStore();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (query.length > 2) {
        setIsSearching(true);
        try {
          const res = await searchCity(query);
          setResults(res);
        } catch (err) {
          console.error(err);
        } finally {
          setIsSearching(false);
        }
      } else {
        setResults([]);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  const handleAddCity = (city: any) => {
    if (!isPremium && cities.length >= 2) {
      alert("Premium required to save more than 2 cities. Please upgrade to Pro.");
      return;
    }
    if (cities.length >= 5) {
      alert("Maximum of 5 cities allowed.");
      return;
    }
    
    if (cities.some(c => c.id === String(city.id))) {
      setPrimaryCity(String(city.id));
      navigate('/');
      return;
    }

    addCity({
      id: String(city.id),
      name: `${city.name}${city.admin1 ? `, ${city.admin1}` : ''}`,
      lat: city.latitude,
      lon: city.longitude,
      isDefault: cities.length === 0
    });
    setPrimaryCity(String(city.id));
    setQuery('');
    setResults([]);
    navigate('/');
  };

  const handleRemoveCity = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (cities.length === 1) {
      alert("You must have at least one city saved.");
      return;
    }
    removeCity(id);
  };

  return (
    <div className="flex flex-col gap-lg mb-24 md:mb-0 fade-in w-full max-w-2xl mx-auto">
      <div>
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg mb-xs">Locations</h1>
        <p className="font-body-md text-body-md text-on-surface-variant">Search and manage your saved cities.</p>
      </div>

      <div className="glass-card rounded-xl p-sm flex items-center gap-sm">
        <span className="material-symbols-outlined text-on-surface-variant ml-sm">search</span>
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a city..."
          className="bg-transparent border-none flex-1 text-on-surface font-body-md outline-none px-2 py-1 placeholder:text-on-surface-variant/50"
        />
        {query && (
          <button onClick={() => setQuery('')} className="text-on-surface-variant mr-sm flex items-center justify-center">
            <span className="material-symbols-outlined">close</span>
          </button>
        )}
      </div>

      {query.length > 2 && (
        <div className="glass-card rounded-xl overflow-hidden flex flex-col">
          {isSearching ? (
            <div className="p-md text-center text-on-surface-variant font-data-mono">Searching...</div>
          ) : results.length > 0 ? (
            results.map((result) => (
              <button 
                key={result.id}
                onClick={() => handleAddCity(result)}
                className="p-md flex items-center justify-between hover:bg-white/5 border-b border-white/5 last:border-b-0 text-left transition-colors"
              >
                <div>
                  <div className="font-body-md text-on-surface">{result.name}</div>
                  <div className="font-data-mono text-[12px] text-on-surface-variant">
                    {result.admin1 ? `${result.admin1}, ` : ''}{result.country}
                  </div>
                </div>
                <span className="material-symbols-outlined text-primary">add</span>
              </button>
            ))
          ) : (
             <div className="p-md text-center text-on-surface-variant font-data-mono">No results found.</div>
          )}
        </div>
      )}

      {query.length === 0 && (
        <div className="flex flex-col gap-sm">
          <h3 className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant mt-sm px-xs">Saved Locations</h3>
          <div className="flex flex-col gap-sm">
            {cities.map(city => (
              <div 
                key={city.id}
                onClick={() => {
                  setPrimaryCity(city.id);
                  navigate('/');
                }}
                className="glass-card rounded-xl p-md flex items-center justify-between cursor-pointer hover:bg-white/[0.06] transition-colors"
              >
                <div className="flex items-center gap-md">
                  <span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>location_city</span>
                  <div>
                    <h3 className="font-body-lg text-on-surface">{city.name}</h3>
                  </div>
                </div>
                <button 
                  onClick={(e) => handleRemoveCity(city.id, e)}
                  className="text-on-surface-variant hover:text-error transition-colors p-sm"
                >
                  <span className="material-symbols-outlined">delete</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
