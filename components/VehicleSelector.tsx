import React, { useState, useEffect } from 'react';
import { MAKES, MODELS, YEARS, VARIANTS } from '../services/mockDb';
import { SelectedVehicle, VehicleMake, VehicleModel, VehicleYear, VehicleVariant } from '../types';

interface VehicleSelectorProps {
  onSelect: (vehicle: SelectedVehicle) => void;
}

export const VehicleSelector: React.FC<VehicleSelectorProps> = ({ onSelect }) => {
  const [mode, setMode] = useState<'search' | 'manual'>('search');
  
  // Search Mode State
  const [make, setMake] = useState<VehicleMake | null>(null);
  const [model, setModel] = useState<VehicleModel | null>(null);
  const [year, setYear] = useState<VehicleYear | null>(null);
  const [variant, setVariant] = useState<VehicleVariant | null>(null);

  // Manual Mode State
  const [manualMake, setManualMake] = useState('');
  const [manualModel, setManualModel] = useState('');
  const [manualYear, setManualYear] = useState('');
  const [manualVariant, setManualVariant] = useState('');

  // Handlers for Search Mode
  const handleMakeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const m = MAKES.find(x => x.id === e.target.value) || null;
    setMake(m); setModel(null); setYear(null); setVariant(null);
  };

  const handleModelChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const m = MODELS[make?.id || '']?.find(x => x.id === e.target.value) || null;
    setModel(m); setYear(null); setVariant(null);
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const y = YEARS['default'].find(x => x.id === e.target.value) || null;
    setYear(y); setVariant(null);
  };

  const handleVariantChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const v = VARIANTS['default'].find(x => x.id === e.target.value) || null;
    setVariant(v);
  };

  // Effect to propagate changes
  useEffect(() => {
    if (mode === 'search') {
      if (make && model && year && variant) {
        onSelect({ make, model, year, variant });
      }
    } else {
        // Manual mode: only propagate if valid-ish
        if (manualMake.length > 1 && manualModel.length > 1 && manualYear.length === 4) {
             onSelect({
                 make: { id: 'manual', name: manualMake },
                 model: { id: 'manual', makeId: 'manual', name: manualModel },
                 year: { id: 'manual', modelId: 'manual', year: parseInt(manualYear) },
                 variant: { id: 'manual', yearId: 'manual', name: manualVariant || 'Custom', engine: 'Unknown' }
             });
        }
    }
  }, [make, model, year, variant, manualMake, manualModel, manualYear, manualVariant, mode, onSelect]);

  const selectClass = "w-full bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block p-2.5 placeholder-slate-400 disabled:opacity-50";
  const inputClass = "w-full bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block p-2.5 placeholder-slate-400";

  return (
    <div className="bg-slate-900 rounded-xl shadow-lg border border-slate-800 overflow-hidden">
        {/* Tabs */}
        <div className="flex border-b border-slate-800">
            <button 
                onClick={() => setMode('search')}
                className={`flex-1 py-3 text-sm font-medium transition-colors ${mode === 'search' ? 'bg-primary-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'}`}
            >
                Search Database
            </button>
            <button 
                onClick={() => setMode('manual')}
                className={`flex-1 py-3 text-sm font-medium transition-colors ${mode === 'manual' ? 'bg-primary-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'}`}
            >
                Manual Entry
            </button>
        </div>

        <div className="p-4">
            {mode === 'search' ? (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                        <label className="block mb-2 text-xs font-medium text-slate-400 uppercase tracking-wider">Make</label>
                        <select className={selectClass} onChange={handleMakeChange} value={make?.id || ''}>
                        <option value="">Select Make</option>
                        {MAKES.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                        </select>
                    </div>

                    <div>
                        <label className="block mb-2 text-xs font-medium text-slate-400 uppercase tracking-wider">Model</label>
                        <select className={selectClass} onChange={handleModelChange} value={model?.id || ''} disabled={!make}>
                        <option value="">Select Model</option>
                        {make && MODELS[make.id]?.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                        </select>
                    </div>

                    <div>
                        <label className="block mb-2 text-xs font-medium text-slate-400 uppercase tracking-wider">Year</label>
                        <select className={selectClass} onChange={handleYearChange} value={year?.id || ''} disabled={!model}>
                        <option value="">Select Year</option>
                        {YEARS['default'].map(y => <option key={y.id} value={y.id}>{y.year}</option>)}
                        </select>
                    </div>

                    <div>
                        <label className="block mb-2 text-xs font-medium text-slate-400 uppercase tracking-wider">Variant</label>
                        <select className={selectClass} onChange={handleVariantChange} value={variant?.id || ''} disabled={!year}>
                        <option value="">Select Trim/Engine</option>
                        {VARIANTS['default'].map(v => <option key={v.id} value={v.id}>{v.name} - {v.engine}</option>)}
                        </select>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                     <div>
                        <label className="block mb-2 text-xs font-medium text-slate-400 uppercase tracking-wider">Make</label>
                        <input 
                            type="text" 
                            placeholder="e.g. Pontiac" 
                            className={inputClass}
                            value={manualMake}
                            onChange={e => setManualMake(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block mb-2 text-xs font-medium text-slate-400 uppercase tracking-wider">Model</label>
                        <input 
                            type="text" 
                            placeholder="e.g. Firebird" 
                            className={inputClass}
                            value={manualModel}
                            onChange={e => setManualModel(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block mb-2 text-xs font-medium text-slate-400 uppercase tracking-wider">Year</label>
                        <input 
                            type="number" 
                            placeholder="e.g. 1982" 
                            className={inputClass}
                            value={manualYear}
                            onChange={e => setManualYear(e.target.value)}
                        />
                    </div>
                     <div>
                        <label className="block mb-2 text-xs font-medium text-slate-400 uppercase tracking-wider">Variant (Opt)</label>
                        <input 
                            type="text" 
                            placeholder="e.g. Trans Am" 
                            className={inputClass}
                            value={manualVariant}
                            onChange={e => setManualVariant(e.target.value)}
                        />
                    </div>
                </div>
            )}
        </div>
    </div>
  );
};