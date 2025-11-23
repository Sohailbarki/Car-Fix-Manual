import React from 'react';
import { DiagnosisResult } from '../types';
import { Wrench, AlertTriangle, Clock, CheckCircle, BookOpen, ZoomIn, PenTool } from 'lucide-react';

interface RepairPlanProps {
  diagnosis: DiagnosisResult;
  onGenerateVideo: () => void;
}

export const RepairPlan: React.FC<RepairPlanProps> = ({ diagnosis, onGenerateVideo }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Diagnosis Summary */}
      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">Diagnosis Result</h2>
            <p className="text-slate-400 text-sm">AI Confidence: High</p>
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide
            ${diagnosis.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' : 
              diagnosis.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'}`}>
            {diagnosis.difficulty} Difficulty
          </div>
        </div>
        
        <p className="text-slate-300 mb-4 leading-relaxed text-justify">{diagnosis.summary}</p>
        
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center text-slate-400 bg-slate-900 px-3 py-2 rounded-lg">
            <Clock className="w-4 h-4 mr-2 text-primary-500" />
            {diagnosis.estimatedTime}
          </div>
          <div className="flex items-center text-slate-400 bg-slate-900 px-3 py-2 rounded-lg">
            <Wrench className="w-4 h-4 mr-2 text-primary-500" />
            {diagnosis.requiredParts.length} Parts Required
          </div>
        </div>
      </div>
      
      {/* Manual / Diagram Reference */}
      {diagnosis.manualDiagramUrl && (
        <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
            <div className="p-4 border-b border-slate-700 flex justify-between items-center bg-slate-800/50">
                <h3 className="text-white font-semibold flex items-center">
                    <BookOpen className="w-5 h-5 mr-2 text-primary-400" />
                    Original User Manual Diagram
                </h3>
                <span className="text-xs text-slate-500">Ref: {diagnosis.likelyCauses[0] || 'General'}</span>
            </div>
            <div className="relative group bg-slate-900 flex justify-center p-4">
                <div className="relative max-w-full">
                    <img 
                        src={diagnosis.manualDiagramUrl} 
                        alt="Technical Manual Diagram" 
                        className="rounded-lg border border-slate-700 shadow-md max-h-[400px] object-contain"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg">
                         <button className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full flex items-center font-medium border border-white/30">
                            <ZoomIn className="w-4 h-4 mr-2" /> View Full Size
                         </button>
                    </div>
                </div>
            </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex justify-end">
        <button 
          onClick={onGenerateVideo}
          className="bg-gradient-to-r from-slate-700 to-slate-600 hover:from-slate-600 hover:to-slate-500 text-white px-6 py-3 rounded-lg font-semibold shadow-lg shadow-slate-900/20 flex items-center transition-all transform hover:scale-105 border border-slate-500"
        >
          <PenTool className="w-5 h-5 mr-2 text-white" />
          Generate Technical Schematics
        </button>
      </div>

      {/* Steps */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-white px-1">Guided Repair Steps</h3>
        {diagnosis.steps.map((step) => (
          <div key={step.order} className="bg-slate-800 p-5 rounded-lg border border-slate-700 flex gap-4 group hover:border-primary-500/50 transition-colors">
            <div className="flex-shrink-0 w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center text-slate-300 font-bold font-mono border border-slate-600 group-hover:bg-primary-500 group-hover:text-white transition-colors">
              {step.order}
            </div>
            <div className="flex-grow">
              <p className="text-slate-200 text-lg mb-2 font-medium">{step.text}</p>
              
              <div className="flex flex-wrap gap-3 mt-3">
                {step.torqueNm && (
                  <span className="flex items-center text-xs font-medium text-slate-400 bg-slate-900 px-2 py-1 rounded border border-slate-700">
                    <Wrench className="w-3 h-3 mr-1" /> Torque: {step.torqueNm}
                  </span>
                )}
                {step.safetyNote && (
                  <span className="flex items-center text-xs font-medium text-amber-400 bg-amber-900/20 px-2 py-1 rounded border border-amber-900/30">
                    <AlertTriangle className="w-3 h-3 mr-1" /> Safety: {step.safetyNote}
                  </span>
                )}
                {step.tools.map((tool, i) => (
                  <span key={i} className="text-xs text-slate-500 border border-slate-700 px-2 py-1 rounded">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex-shrink-0 pt-1">
              <button className="text-slate-600 hover:text-green-500 transition-colors">
                <CheckCircle className="w-6 h-6" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};