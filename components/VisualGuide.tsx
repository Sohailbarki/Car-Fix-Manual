import React, { useState } from 'react';
import { VisualJob } from '../types';
import { Loader2, Download, FileText, ChevronLeft, ChevronRight, ZoomIn, Printer } from 'lucide-react';

interface VisualGuideProps {
  job: VisualJob;
}

export const VisualGuide: React.FC<VisualGuideProps> = ({ job }) => {
  const [pageIndex, setPageIndex] = useState(0);
  
  if (job.status === 'idle') return null;

  const pages = job.pages || [];
  const hasPages = pages.length > 0;

  const handlePrev = () => {
      if (pageIndex > 0) setPageIndex(pageIndex - 1);
  };

  const handleNext = () => {
      if (pageIndex < pages.length - 1) setPageIndex(pageIndex + 1);
  };

  return (
    <div className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 shadow-2xl mb-8 relative flex flex-col">
      
      {/* Header Toolbar */}
      <div className="bg-slate-900 p-3 border-b border-slate-700 flex justify-between items-center">
         <div className="flex items-center space-x-2">
            <div className="bg-slate-800 p-1.5 rounded text-slate-400">
                <FileText className="w-4 h-4" />
            </div>
            <span className="text-sm font-medium text-slate-200">Repair_Schematics_Generated.pdf</span>
         </div>
         
         {hasPages && (
             <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1 bg-slate-800 rounded-lg p-1">
                    <button 
                        onClick={handlePrev} 
                        disabled={pageIndex === 0}
                        className="p-1 hover:bg-slate-700 rounded disabled:opacity-30 disabled:hover:bg-transparent text-white"
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-xs text-slate-400 px-2 min-w-[60px] text-center font-mono">
                        {pageIndex + 1} / {pages.length}
                    </span>
                    <button 
                        onClick={handleNext} 
                        disabled={pageIndex === pages.length - 1}
                        className="p-1 hover:bg-slate-700 rounded disabled:opacity-30 disabled:hover:bg-transparent text-white"
                    >
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
             </div>
         )}

         <div className="flex items-center space-x-2">
            <button className="p-2 hover:bg-slate-800 rounded text-slate-400 hover:text-white" title="Zoom">
                <ZoomIn className="w-4 h-4" />
            </button>
             <button className="p-2 hover:bg-slate-800 rounded text-slate-400 hover:text-white" title="Print">
                <Printer className="w-4 h-4" />
            </button>
         </div>
      </div>

      {/* Viewer Area */}
      <div className="flex-grow bg-slate-500/20 min-h-[500px] flex items-center justify-center p-8 overflow-auto relative">
        
        {/* Processing State */}
        {(job.status === 'queued' || job.status === 'processing') && (
            <div className="text-center p-8 bg-slate-900 rounded-xl border border-slate-800 shadow-lg">
                <div className="relative w-16 h-16 mx-auto mb-4">
                    <div className="absolute inset-0 border-4 border-slate-700 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
                <h3 className="text-lg font-bold text-white mb-1">Compiling Schematics...</h3>
                <p className="text-slate-400 text-sm max-w-xs mx-auto">
                    Generating exploded views and safety data sheets.
                </p>
            </div>
        )}

        {/* Failed State */}
        {job.status === 'failed' && (
            <div className="text-center p-8 bg-slate-900 rounded-xl border border-slate-800">
                <div className="w-12 h-12 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <FileText className="w-6 h-6" />
                </div>
                <h3 className="text-md font-bold text-white">Generation Failed</h3>
                <p className="text-slate-400 text-sm">{job.error || "Could not generate document."}</p>
            </div>
        )}

        {/* Completed State (Page View) */}
        {job.status === 'completed' && hasPages && (
            <div className="bg-white shadow-2xl w-full max-w-2xl aspect-[8.5/11] relative transition-all duration-300 animate-fade-in">
                <img 
                  src={pages[pageIndex]} 
                  alt={`Page ${pageIndex + 1}`} 
                  className="w-full h-full object-contain"
                />
                <div className="absolute bottom-4 right-4 text-[10px] text-slate-400">
                    AutoGen ID: {job.id.substring(0,8)} • Page {pageIndex + 1}
                </div>
            </div>
        )}

        {/* No Pages Error */}
        {job.status === 'completed' && !hasPages && (
             <div className="text-center text-slate-400">No pages available to display.</div>
        )}

      </div>

      {/* Footer Download */}
      {job.status === 'completed' && hasPages && (
          <div className="bg-slate-900 p-4 border-t border-slate-700 flex justify-end">
            <a 
              href={pages[pageIndex]} 
              download={`schematic_page_${pageIndex + 1}.png`}
              className="bg-primary-600 hover:bg-primary-500 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-colors shadow-lg shadow-primary-600/20"
            >
              <Download className="w-4 h-4 mr-2" />
              Download Current Page
            </a>
          </div>
      )}
    </div>
  );
};