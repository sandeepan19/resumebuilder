import React from 'react';
import { ActiveTab, ResumeTemplate } from '../types';
import { 
  FileText, 
  Target, 
  Zap, 
  MessageSquare, 
  Palette, 
  Download, 
  RotateCcw, 
  Sparkles, 
  Copy,
  Printer
} from 'lucide-react';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  selectedTemplate: ResumeTemplate;
  setSelectedTemplate: (template: ResumeTemplate) => void;
  onLoadSample: () => void;
  onClear: () => void;
  onExportMarkdown: () => void;
  onPrintPdf: () => void;
  hasResumeData: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  selectedTemplate,
  setSelectedTemplate,
  onLoadSample,
  onClear,
  onExportMarkdown,
  onPrintPdf,
  hasResumeData,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-900 text-slate-100 border-b border-slate-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-blue-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/20 ring-1 ring-white/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-indigo-200">
                  ResuMate AI
                </span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  Gemini 3.6
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                ATS Resume Builder & AI Career Coach
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center space-x-1 bg-slate-800/80 p-1 rounded-xl border border-slate-700/60">
            <button
              id="nav-tab-builder"
              onClick={() => setActiveTab('builder')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'builder'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Resume Builder</span>
            </button>

            <button
              id="nav-tab-optimizer"
              onClick={() => setActiveTab('optimizer')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'optimizer'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <Target className="w-4 h-4 text-emerald-400" />
              <span>ATS Gap Analysis</span>
            </button>

            <button
              id="nav-tab-enhancer"
              onClick={() => setActiveTab('enhancer')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'enhancer'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span>X-Y-Z Enhancer</span>
            </button>

            <button
              id="nav-tab-coach"
              onClick={() => setActiveTab('coach')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'coach'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <MessageSquare className="w-4 h-4 text-cyan-400" />
              <span>AI Career Coach</span>
            </button>
          </nav>

          {/* Actions & Tools */}
          <div className="flex items-center space-x-2">
            <button
              id="btn-load-sample"
              onClick={onLoadSample}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700/80 transition-colors"
              title="Load sample Senior Developer resume"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span className="hidden lg:inline">Sample Resume</span>
            </button>

            <button
              id="btn-print-pdf"
              onClick={onPrintPdf}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm transition-colors"
              title="Print or Save PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Export PDF</span>
            </button>

            <button
              id="btn-export-markdown"
              onClick={onExportMarkdown}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              title="Copy Markdown"
            >
              <Copy className="w-4 h-4" />
            </button>

            <button
              id="btn-clear-resume"
              onClick={onClear}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
              title="Clear all fields"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Row */}
        <div className="md:hidden flex items-center justify-around py-2 border-t border-slate-800 text-xs">
          <button
            onClick={() => setActiveTab('builder')}
            className={`flex flex-col items-center space-y-1 ${activeTab === 'builder' ? 'text-indigo-400 font-medium' : 'text-slate-400'}`}
          >
            <FileText className="w-4 h-4" />
            <span>Builder</span>
          </button>
          <button
            onClick={() => setActiveTab('optimizer')}
            className={`flex flex-col items-center space-y-1 ${activeTab === 'optimizer' ? 'text-indigo-400 font-medium' : 'text-slate-400'}`}
          >
            <Target className="w-4 h-4" />
            <span>ATS Match</span>
          </button>
          <button
            onClick={() => setActiveTab('enhancer')}
            className={`flex flex-col items-center space-y-1 ${activeTab === 'enhancer' ? 'text-indigo-400 font-medium' : 'text-slate-400'}`}
          >
            <Zap className="w-4 h-4" />
            <span>Enhancer</span>
          </button>
          <button
            onClick={() => setActiveTab('coach')}
            className={`flex flex-col items-center space-y-1 ${activeTab === 'coach' ? 'text-indigo-400 font-medium' : 'text-slate-400'}`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Coach</span>
          </button>
        </div>
      </div>
    </header>
  );
};
