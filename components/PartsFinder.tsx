import React, { useState, useEffect } from 'react';
import { searchMockParts } from '../services/mockDb';
import { PartResult } from '../types';
import { MapPin, ShoppingCart, Navigation, Search, X } from 'lucide-react';

interface PartsFinderProps {
  partsNeeded: string[];
  onBack: () => void;
}

export const PartsFinder: React.FC<PartsFinderProps> = ({ partsNeeded, onBack }) => {
  const [results, setResults] = useState<PartResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [sortBy, setSortBy] = useState<'price' | 'distance'>('distance');
  
  // Location State
  const [locationQuery, setLocationQuery] = useState('');
  const [activeLocation, setActiveLocation] = useState('Current Location');
  const [showLocationInput, setShowLocationInput] = useState(false);

  const fetchParts = async (loc: string) => {
    setLoading(true);
    let allParts: PartResult[] = [];
    if (partsNeeded.length > 0) {
      // Pass location to mock service to get localized results
      const found = await searchMockParts(partsNeeded[0], loc);
      allParts = found;
    }
    setResults(allParts);
    setLoading(false);
  };

  // Initial fetch on mount or when parts change
  useEffect(() => {
    fetchParts(activeLocation);
  }, [partsNeeded]);

  const handleSearchLocation = (e: React.FormEvent) => {
    e.preventDefault();
    if(!locationQuery.trim()) return;
    setActiveLocation(locationQuery);
    setShowLocationInput(false);
    fetchParts(locationQuery);
  };

  const handleGeoLocation = () => {
      setLoading(true);
      if ("geolocation" in navigator) {
          navigator.geolocation.getCurrentPosition((position) => {
              // In a real app, we'd reverse geocode coords here. 
              // For now, we use a generic label but the mock service treats it as a fresh location.
              const loc = `GPS: ${position.coords.latitude.toFixed(2)}, ${position.coords.longitude.toFixed(2)}`;
              setActiveLocation("My Location");
              setLocationQuery("");
              setShowLocationInput(false);
              fetchParts(loc);
          }, (error) => {
              console.error(error);
              setLoading(false);
              alert("Could not retrieve location. Please enter your postcode manually.");
          });
      } else {
          setLoading(false);
          alert("Geolocation is not supported by your browser.");
      }
  }

  const sortedResults = [...results].sort((a, b) => {
    if (sortBy === 'price') return a.price - b.price;
    return a.distanceKm - b.distanceKm;
  });

  return (
    <div className="h-full flex flex-col">
      {/* Header Area with Location */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-bold text-white">Local Parts Finder</h2>
        </div>

        {/* Location Bar */}
        {!showLocationInput ? (
            <div className="flex items-center justify-between text-sm bg-slate-800/50 p-2 rounded-lg border border-slate-700 transition-all hover:border-slate-600">
                <div className="flex items-center text-slate-300 truncate">
                    <MapPin className="w-4 h-4 text-primary-500 mr-2 flex-shrink-0" />
                    <span className="truncate mr-2">Near: <span className="font-semibold text-white">{activeLocation}</span></span>
                </div>
                <button 
                    onClick={() => setShowLocationInput(true)}
                    className="text-primary-400 hover:text-primary-300 font-medium text-xs px-2 py-1 rounded hover:bg-primary-500/10 transition-colors"
                >
                    Change
                </button>
            </div>
        ) : (
            <form onSubmit={handleSearchLocation} className="flex gap-2 items-center animate-fade-in">
                <div className="relative flex-grow">
                    <input 
                        type="text" 
                        placeholder="Enter Postcode or Zip..."
                        className="w-full bg-slate-800 border border-slate-600 rounded-lg py-1.5 pl-3 pr-8 text-sm text-white focus:ring-2 focus:ring-primary-500 outline-none placeholder-slate-500"
                        value={locationQuery}
                        onChange={(e) => setLocationQuery(e.target.value)}
                        autoFocus
                    />
                    <button 
                        type="button"
                        onClick={() => setShowLocationInput(false)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                    >
                        <X className="w-3 h-3" />
                    </button>
                </div>
                <button 
                    type="button"
                    onClick={handleGeoLocation}
                    title="Use GPS Location"
                    className="bg-slate-700 p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-600 transition-colors"
                >
                    <Navigation className="w-4 h-4" />
                </button>
                <button 
                    type="submit"
                    className="bg-primary-600 p-2 rounded-lg text-white hover:bg-primary-500 transition-colors"
                >
                    <Search className="w-4 h-4" />
                </button>
            </form>
        )}
      </div>

      {/* Results & Sort */}
      {loading ? (
        <div className="flex-grow flex items-center justify-center min-h-[200px]">
             <div className="flex flex-col items-center">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary-500 mb-3"></div>
                <p className="text-slate-500 text-sm">Searching inventory nearby...</p>
             </div>
        </div>
      ) : (
        <div className="flex flex-col h-full">
             <div className="flex justify-end mb-3">
                <div className="flex bg-slate-800 rounded-lg p-1 border border-slate-700">
                    <button 
                        onClick={() => setSortBy('distance')}
                        className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${sortBy === 'distance' ? 'bg-slate-600 text-white' : 'text-slate-400 hover:text-white'}`}
                    >
                        Closest
                    </button>
                    <button 
                        onClick={() => setSortBy('price')}
                        className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${sortBy === 'price' ? 'bg-slate-600 text-white' : 'text-slate-400 hover:text-white'}`}
                    >
                        Cheapest
                    </button>
                </div>
            </div>

            <div className="space-y-4 flex-grow overflow-y-auto scrollbar-hide pr-1">
                {partsNeeded.length === 0 && <p className="text-slate-400 text-center py-8">No parts identified in diagnosis.</p>}
                
                {sortedResults.map((part) => (
                    <div key={part.id} className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex gap-4 hover:border-slate-500 transition-colors group">
                        <img src={part.thumbnailUrl} alt={part.name} className="w-16 h-16 object-cover rounded-lg bg-slate-700 flex-shrink-0" />
                        
                        <div className="flex-grow min-w-0">
                            <div className="flex justify-between items-start">
                                <h4 className="text-white font-medium truncate pr-2 text-sm">{part.name}</h4>
                                <span className="text-green-400 font-bold font-mono text-sm">${part.price.toFixed(2)}</span>
                            </div>
                            <p className="text-xs text-slate-400 mb-2">{part.vendorName}</p>
                            
                            <div className="flex items-center text-xs text-slate-500 gap-3">
                                <span className="flex items-center">
                                    <MapPin className="w-3 h-3 mr-1" /> {part.distanceKm}km
                                </span>
                                <span className={`px-1.5 py-0.5 rounded ${part.inStock ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                                    {part.inStock ? 'In Stock' : 'Out'}
                                </span>
                            </div>
                        </div>
                        
                        <div className="flex flex-col justify-center">
                            <button className="p-2 bg-primary-600 hover:bg-primary-500 text-white rounded-lg transition-colors shadow-lg shadow-primary-500/20">
                                <ShoppingCart className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                ))}
                
                {results.length > 0 && (
                    <div className="bg-slate-800/50 border border-slate-800 rounded-xl p-3 text-center mt-2">
                        <p className="text-xs text-slate-500">
                            Found {results.length} vendors near <span className="text-slate-400">{activeLocation}</span>
                        </p>
                    </div>
                )}
            </div>
        </div>
      )}
    </div>
  );
};