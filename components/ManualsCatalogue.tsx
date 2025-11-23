import React, { useState, useEffect } from 'react';
import { BookOpen, Search, Download, FileText, Layers, Loader2, ExternalLink } from 'lucide-react';
import { Manual } from '../types';
import { searchManuals, MAKES } from '../services/mockDb';

export const ManualsCatalogue: React.FC = () => {
  const [manuals, setManuals] = useState<Manual[]>([]);
  const [loading, setLoading] = useState(true);
  
  // State to track which manual is currently being "downloaded/opened"
  const [openingId, setOpeningId] = useState<string | null>(null);
  
  // Filters
  const [selectedMake, setSelectedMake] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = async () => {
    setLoading(true);
    // Pass simple filters to mock service
    const results = await searchManuals(selectedMake, '', searchQuery);
    setManuals(results);
    setLoading(false);
  };

  const handleOpenManual = (manual: Manual) => {
    setOpeningId(manual.id);
    
    // Simulate a network request/preparation delay
    setTimeout(() => {
        setOpeningId(null);
        
        // For the mock app, we generate a visual placeholder if the link is generic or hash
        // In production, this would be the actual S3/Blob URL
        const targetUrl = (manual.downloadUrl && manual.downloadUrl !== '#') 
            ? manual.downloadUrl 
            : `https://placehold.co/600x800/FFF/0f172a?text=${encodeURIComponent(manual.title)}\n(PDF+Preview)`;
            
        window.open(targetUrl, '_blank');
    }, 1000);
  };

  // Initial load
  useEffect(() => {
    handleSearch();
  }, []);

  return (
    <div className="space-y-8 animate-fade-in">
        {/* Header / Search Bar */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 p-8 rounded-2xl border border-slate-700 shadow-xl">
            <div className="max-w-3xl">
                <h2 className="text-3xl font-bold text-white mb-4 flex items-center">
                    <BookOpen className="w-8 h-8 mr-3 text-primary-500" />
                    Vehicle Manuals Library
                </h2>
                <p className="text-slate-400 mb-8">
                    Access over 50,000+ OEM service manuals, wiring diagrams, and owner's guides. 
                    All documents are sourced from official manufacturer feeds or open-license repositories.
                </p>
                
                <div className="flex flex-col md:flex-row gap-4">
                    <select 
                        className="bg-slate-800 border border-slate-600 text-white rounded-lg p-3 min-w-[200px] focus:ring-2 focus:ring-primary-500 outline-none"
                        value={selectedMake}
                        onChange={(e) => setSelectedMake(e.target.value)}
                    >
                        <option value="">All Makes</option>
                        {MAKES.map(m => <option key={m.id} value={m.name}>{m.name}</option>)}
                    </select>
                    
                    <div className="relative flex-grow">
                        <input 
                            type="text"
                            placeholder="Search by model, year, or keyword (e.g. 'Camry Wiring')"
                            className="w-full bg-slate-800 border border-slate-600 text-white rounded-lg p-3 pl-10 focus:ring-2 focus:ring-primary-500 outline-none"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                        />
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    </div>
                    
                    <button 
                        onClick={handleSearch}
                        className="bg-primary-600 hover:bg-primary-500 text-white font-bold py-3 px-8 rounded-lg transition-colors shadow-lg shadow-primary-600/20"
                    >
                        Find Manuals
                    </button>
                </div>
            </div>
        </div>

        {/* Results Grid */}
        {loading ? (
            <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {manuals.length === 0 ? (
                    <div className="col-span-full text-center py-12 bg-slate-900/50 rounded-xl border border-slate-800 border-dashed">
                        <BookOpen className="w-12 h-12 mx-auto text-slate-600 mb-3" />
                        <h3 className="text-xl font-semibold text-slate-300">No manuals found</h3>
                        <p className="text-slate-500">Try adjusting your search filters or check back later.</p>
                    </div>
                ) : (
                    manuals.map(manual => (
                        <div key={manual.id} className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 hover:border-primary-500/50 transition-all group hover:shadow-xl hover:shadow-primary-900/10 flex flex-col">
                            <div className="relative h-48 bg-slate-700 overflow-hidden cursor-pointer" onClick={() => handleOpenManual(manual)}>
                                <img 
                                    src={manual.coverUrl} 
                                    alt={manual.title} 
                                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" 
                                />
                                <div className="absolute top-2 right-2">
                                    <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                                        manual.type === 'Service Manual' ? 'bg-blue-500/90 text-white' :
                                        manual.type === 'Wiring Diagram' ? 'bg-yellow-500/90 text-black' :
                                        'bg-slate-600/90 text-white'
                                    }`}>
                                        {manual.type}
                                    </span>
                                </div>
                                {/* Hover Overlay */}
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <span className="bg-white/20 backdrop-blur-sm p-2 rounded-full">
                                        <ExternalLink className="w-6 h-6 text-white" />
                                    </span>
                                </div>
                            </div>
                            
                            <div className="p-5 flex-grow flex flex-col">
                                <h3 className="text-lg font-bold text-white mb-1 line-clamp-2 h-[3.5rem]">{manual.title}</h3>
                                <p className="text-sm text-slate-400 mb-4">{manual.make} • {manual.model} • {manual.yearRange}</p>
                                
                                <div className="mt-auto flex items-center justify-between text-xs text-slate-500 border-t border-slate-700 pt-3">
                                    <div className="flex items-center space-x-3">
                                        <span className="flex items-center"><FileText className="w-3 h-3 mr-1"/> {manual.format}</span>
                                        <span className="flex items-center"><Layers className="w-3 h-3 mr-1"/> {manual.size}</span>
                                    </div>
                                    <button 
                                        onClick={() => handleOpenManual(manual)}
                                        disabled={openingId === manual.id}
                                        className={`font-semibold flex items-center transition-colors ${openingId === manual.id ? 'text-slate-500' : 'text-primary-400 hover:text-primary-300'}`}
                                    >
                                        {openingId === manual.id ? (
                                            <><Loader2 className="w-3 h-3 mr-1 animate-spin" /> Opening...</>
                                        ) : (
                                            <><Download className="w-3 h-3 mr-1" /> Get</>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        )}
    </div>
  );
};