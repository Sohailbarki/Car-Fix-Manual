import React, { useState } from 'react';
import { VehicleSelector } from './components/VehicleSelector';
import { RepairPlan } from './components/RepairPlan';
import { VisualGuide } from './components/VisualGuide';
import { PartsFinder } from './components/PartsFinder';
import { ManualsCatalogue } from './components/ManualsCatalogue';
import { SelectedVehicle, DiagnosisResult, VisualJob } from './types';
import { diagnoseVehicleProblem, generateRepairVisual } from './services/geminiService';
import { Car, ArrowRight, Settings, Wrench, BookOpen, PenTool } from 'lucide-react';

// Placeholder pages for fallback simulation (Simulating Step-by-Step Schematics)
const FALLBACK_PAGES = [
    "https://placehold.co/800x1000/fff/333?text=SCHEMATIC+1%3A+ACCESS+COMPONENTS\n\n(Visualizing+Disassembly)&font=roboto",
    "https://placehold.co/800x1000/fff/333?text=SCHEMATIC+2%3A+REMOVE+%26+REPLACE\n\n(Visualizing+Core+Repair)&font=roboto",
    "https://placehold.co/800x1000/fff/333?text=SCHEMATIC+3%3A+REASSEMBLY\n\n(Visualizing+Installation)&font=roboto"
];

type AppView = 'diagnose' | 'manuals';

const App: React.FC = () => {
  // View State
  const [view, setView] = useState<AppView>('diagnose');

  // Diagnose State
  const [vehicle, setVehicle] = useState<SelectedVehicle | null>(null);
  const [problem, setProblem] = useState('');
  const [isDiagnosing, setIsDiagnosing] = useState(false);
  const [diagnosis, setDiagnosis] = useState<DiagnosisResult | null>(null);
  const [visualJob, setVisualJob] = useState<VisualJob>({ id: '', status: 'idle' });
  
  // Diagnosis Handler
  const handleDiagnose = async () => {
    if (!vehicle || !problem) return;
    
    setIsDiagnosing(true);
    // Reset downstream state
    setDiagnosis(null);
    setVisualJob({ id: '', status: 'idle' });
    
    try {
      const result = await diagnoseVehicleProblem(vehicle, problem);
      setDiagnosis(result);
    } catch (e) {
      console.error(e);
    } finally {
      setIsDiagnosing(false);
    }
  };

  // Visual Generation Handler (Multi-Page Diagrams)
  const handleGenerateVisual = async () => {
    if (!vehicle || !diagnosis) return;

    // 1. Queue
    const jobId = Math.random().toString(36);
    setVisualJob({ id: jobId, status: 'queued' });

    // 2. Simulate Processing Delay before Call
    setTimeout(() => setVisualJob(prev => ({ ...prev, status: 'processing' })), 800);

    try {
      // Check if API key is present for real generation
      if (process.env.API_KEY) {
         const { pages } = await generateRepairVisual(vehicle, diagnosis);
         
         if (pages && pages.length > 0) {
            setVisualJob({ id: jobId, status: 'completed', pages: pages });
         } else {
             simulateVisualGeneration(jobId);
         }
      } else {
         simulateVisualGeneration(jobId);
      }
    } catch (e) {
        setVisualJob({ id: jobId, status: 'failed', error: 'Service unavailable' });
    }
  };

  const simulateVisualGeneration = (jobId: string) => {
    setTimeout(() => {
        setVisualJob({ 
            id: jobId, 
            status: 'completed', 
            pages: FALLBACK_PAGES 
        });
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-primary-500 selection:text-white">
      
      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setView('diagnose')}>
            <div className="bg-gradient-to-tr from-primary-600 to-accent-500 p-2 rounded-lg">
              <Wrench className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">AutoFix Atlas</span>
          </div>
          
          {/* Navigation */}
          <nav className="hidden md:flex space-x-1 bg-slate-800 p-1 rounded-lg">
            <button 
                onClick={() => setView('diagnose')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${view === 'diagnose' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
                <div className="flex items-center"><PenTool className="w-4 h-4 mr-2"/> Diagnose & Repair</div>
            </button>
            <button 
                onClick={() => setView('manuals')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${view === 'manuals' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
                 <div className="flex items-center"><BookOpen className="w-4 h-4 mr-2"/> Manuals Library</div>
            </button>
          </nav>

          <div className="flex items-center space-x-4">
             <span className="text-xs text-slate-500 hidden sm:block">Powered by Gemini</span>
             <button className="p-2 rounded-full hover:bg-slate-800 transition-colors">
                <Settings className="w-5 h-5 text-slate-400" />
             </button>
          </div>
        </div>
        
        {/* Mobile Nav (visible on small screens) */}
        <div className="md:hidden flex justify-around border-t border-slate-800 bg-slate-900 p-2">
             <button onClick={() => setView('diagnose')} className={`flex-1 text-center text-xs py-2 rounded ${view === 'diagnose' ? 'text-primary-400 bg-slate-800' : 'text-slate-500'}`}>Diagnose</button>
             <button onClick={() => setView('manuals')} className={`flex-1 text-center text-xs py-2 rounded ${view === 'manuals' ? 'text-primary-400 bg-slate-800' : 'text-slate-500'}`}>Manuals</button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        
        {view === 'manuals' ? (
            <ManualsCatalogue />
        ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Column: Inputs & Diagnosis */}
                <div className="lg:col-span-8 space-y-8">
                
                {/* Step 1: Vehicle Selection */}
                <section>
                    <div className="flex items-center mb-4 space-x-2">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary-600 text-xs font-bold">1</span>
                    <h2 className="text-lg font-semibold">Select Vehicle</h2>
                    </div>
                    <VehicleSelector onSelect={setVehicle} />
                </section>

                {/* Step 2: Problem Input */}
                <section className={`${!vehicle ? 'opacity-50 pointer-events-none blur-[1px]' : 'opacity-100'} transition-all duration-500`}>
                    <div className="flex items-center mb-4 space-x-2">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary-600 text-xs font-bold">2</span>
                    <h2 className="text-lg font-semibold">Describe the Issue</h2>
                    </div>
                    
                    <div className="bg-slate-900 p-1 rounded-xl border border-slate-800 shadow-sm">
                        <div className="relative">
                            <textarea
                                value={problem}
                                onChange={(e) => setProblem(e.target.value)}
                                placeholder="e.g. 'Squeaking noise when braking' or 'Code P0420'"
                                className="w-full bg-transparent text-lg p-4 min-h-[120px] focus:outline-none text-slate-200 placeholder-slate-600 resize-none"
                            />
                            <div className="absolute bottom-4 right-4">
                                <button 
                                    onClick={handleDiagnose}
                                    disabled={isDiagnosing || !problem}
                                    className="bg-white text-slate-900 hover:bg-slate-200 disabled:bg-slate-700 disabled:text-slate-500 px-6 py-2 rounded-lg font-bold flex items-center transition-all shadow-lg shadow-white/10"
                                >
                                    {isDiagnosing ? (
                                        <span className="flex items-center"><span className="animate-spin mr-2">⟳</span> Diagnosing...</span>
                                    ) : (
                                        <span className="flex items-center">Diagnose & Plan <ArrowRight className="ml-2 w-4 h-4"/></span>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Step 3: Results */}
                {diagnosis && (
                    <section className="animate-fade-in-up">
                        <div className="flex items-center mb-4 space-x-2">
                            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary-600 text-xs font-bold">3</span>
                            <h2 className="text-lg font-semibold">Repair Plan</h2>
                        </div>
                        
                        {/* Visual Guide Display (PDF Viewer Style) */}
                        <VisualGuide job={visualJob} />

                        <RepairPlan diagnosis={diagnosis} onGenerateVideo={handleGenerateVisual} />
                    </section>
                )}
                </div>

                {/* Right Column: Parts Sidebar */}
                <div className="lg:col-span-4">
                    <div className="sticky top-24 space-y-6">
                        {/* Context Card */}
                        {vehicle && (
                            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl border border-slate-700 shadow-xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-32 bg-primary-600/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
                                <div className="relative z-10">
                                    <div className="flex items-center space-x-3 mb-4">
                                        <div className="p-3 bg-slate-800 rounded-lg border border-slate-600">
                                            <Car className="w-6 h-6 text-primary-400" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Active Vehicle</p>
                                            <h3 className="text-xl font-bold text-white">{vehicle.year.year} {vehicle.model.name}</h3>
                                            <p className="text-sm text-slate-400">{vehicle.variant.name} • {vehicle.variant.engine}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Parts Finder Widget */}
                        <div className={`bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl min-h-[400px] transition-opacity duration-500 ${diagnosis ? 'opacity-100' : 'opacity-50 grayscale pointer-events-none'}`}>
                            <PartsFinder 
                                partsNeeded={diagnosis?.requiredParts || []} 
                                onBack={() => {}} 
                            />
                        </div>
                        
                        <div className="text-center">
                            <p className="text-xs text-slate-600">
                                Compliance: Utilizing only Open-Licensed manuals and authorized OEM feeds.
                                <br />AutoFix Atlas v1.1.0
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        )}

      </main>
    </div>
  );
};

export default App;