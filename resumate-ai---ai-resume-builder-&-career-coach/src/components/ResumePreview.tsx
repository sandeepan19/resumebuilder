import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { ResumeTemplate, FullResumeData } from '../types';
import { exportResumeToPdf, triggerBrowserPrint } from '../utils/pdfExport';
import { 
  FileText, 
  Code, 
  Copy, 
  Check, 
  Printer, 
  Download,
  Loader2,
  Palette, 
  Sparkles,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Globe,
  Briefcase,
  GraduationCap,
  BarChart2,
  LayoutGrid,
  X,
  SlidersHorizontal,
  CheckCircle2,
  Layers,
  Award
} from 'lucide-react';

interface ResumePreviewProps {
  markdownContent: string;
  setMarkdownContent: (md: string) => void;
  selectedTemplate: ResumeTemplate;
  setSelectedTemplate: (template: ResumeTemplate) => void;
  onPrintPdf: () => void;
  resumeData?: FullResumeData;
}

interface TemplateMeta {
  id: ResumeTemplate;
  label: string;
  category: 'Classic & Executive' | 'Modern & Tech' | 'Visual & Graphical';
  badge: string;
  desc: string;
  atsFriendly: boolean;
  accentColor: string;
}

const TEMPLATES_META: Record<ResumeTemplate, TemplateMeta> = {
  executive: { 
    id: 'executive', 
    label: 'Executive Navy', 
    category: 'Classic & Executive', 
    badge: 'Navy Header', 
    desc: 'Formal navy header, traditional 1-column layout for corporate leadership',
    atsFriendly: true,
    accentColor: 'from-slate-900 to-indigo-950'
  },
  classic: { 
    id: 'classic', 
    label: 'Classic Serif', 
    category: 'Classic & Executive', 
    badge: 'Traditional Serif', 
    desc: 'Timeless Times-style layout for law, finance & academia',
    atsFriendly: true,
    accentColor: 'from-amber-900 to-slate-900'
  },
  minimal: { 
    id: 'minimal', 
    label: 'Minimal Monochrome', 
    category: 'Classic & Executive', 
    badge: 'High Contrast', 
    desc: 'Spacious high-contrast design focusing purely on clean typography',
    atsFriendly: true,
    accentColor: 'from-neutral-800 to-neutral-900'
  },
  nordic: { 
    id: 'nordic', 
    label: 'Nordic Minimalist', 
    category: 'Classic & Executive', 
    badge: 'Cool Slate', 
    desc: 'Scandi-inspired light slate layout with elegant headings',
    atsFriendly: true,
    accentColor: 'from-slate-600 to-slate-800'
  },
  modern: { 
    id: 'modern', 
    label: 'Modern Slate', 
    category: 'Modern & Tech', 
    badge: 'Electric Blue', 
    desc: 'Clean top banner with vibrant indigo section highlights',
    atsFriendly: true,
    accentColor: 'from-indigo-600 to-blue-700'
  },
  tech: { 
    id: 'tech', 
    label: 'Tech Emerald', 
    category: 'Modern & Tech', 
    badge: 'Dev & Engineering', 
    desc: 'SaaS style with monospace section headers & emerald accents',
    atsFriendly: true,
    accentColor: 'from-emerald-600 to-teal-800'
  },
  sidebar_visual: { 
    id: 'sidebar_visual', 
    label: 'Visual Sidebar', 
    category: 'Visual & Graphical', 
    badge: '2-Column Split', 
    desc: 'Modern 2-column layout with dark sidebar & optional skill meters',
    atsFriendly: false,
    accentColor: 'from-indigo-900 via-slate-900 to-purple-950'
  },
  infographic: { 
    id: 'infographic', 
    label: 'Infographic Dashboard', 
    category: 'Visual & Graphical', 
    badge: 'KPIs & Gauges', 
    desc: 'Visual metrics dashboard with KPI stat cards & skill gauges',
    atsFriendly: false,
    accentColor: 'from-blue-900 via-indigo-900 to-cyan-900'
  },
  creative_dark: { 
    id: 'creative_dark', 
    label: 'Creative Dark Gold', 
    category: 'Visual & Graphical', 
    badge: 'Dark & Gold', 
    desc: 'Luxury dark theme canvas with golden accents & glowing bars',
    atsFriendly: false,
    accentColor: 'from-amber-600 via-yellow-600 to-slate-900'
  },
};

export const ResumePreview: React.FC<ResumePreviewProps> = ({
  markdownContent,
  setMarkdownContent,
  selectedTemplate,
  setSelectedTemplate,
  onPrintPdf,
  resumeData,
}) => {
  const [viewMode, setViewMode] = useState<'paper' | 'markdown'>('paper');
  const [copied, setCopied] = useState(false);
  const [showGraphicalMeters, setShowGraphicalMeters] = useState(true);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<'All' | 'Classic & Executive' | 'Modern & Tech' | 'Visual & Graphical'>('All');

  const [isPdfGenerating, setIsPdfGenerating] = useState(false);

  const handleDownloadPdf = async () => {
    setIsPdfGenerating(true);
    try {
      const fileName = `${(fullName || 'Resume').replace(/\s+/g, '_')}_CV.pdf`;
      await exportResumeToPdf('printable-resume-paper', fileName);
    } catch (err) {
      console.error('PDF export error:', err);
      triggerBrowserPrint();
    } finally {
      setIsPdfGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(markdownContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Extract Fallback Info from resumeData or Defaults
  const fullName = resumeData?.contact?.fullName || 'Alex Morgan';
  const targetRole = resumeData?.contact?.targetRole || 'Senior Software Engineer';
  const location = resumeData?.contact?.location || 'San Francisco, CA';
  const phone = resumeData?.contact?.phone || '(415) 890-2341';
  const email = resumeData?.contact?.email || 'alex.morgan@devstudio.io';
  const linkedin = resumeData?.contact?.linkedin || 'linkedin.com/in/alexmorgan';
  const portfolio = resumeData?.contact?.portfolio || 'alexmorgan.dev';
  const summary = resumeData?.summary || 'Results-driven Senior Engineer with expertise in building scalable cloud systems and intuitive user experiences.';
  
  const techSkills = resumeData?.skills?.technical || ['TypeScript', 'React 19', 'Node.js', 'Express', 'Python', 'GraphQL', 'PostgreSQL', 'Redis'];
  const toolSkills = resumeData?.skills?.tools || ['Docker', 'Kubernetes', 'GCP', 'GitHub Actions', 'Vite', 'Datadog'];
  const softSkills = resumeData?.skills?.soft || ['Technical Leadership', 'System Architecture', 'Agile/Scrum', 'Mentorship'];

  const experienceList = resumeData?.experience || [];
  const educationList = resumeData?.education || [];
  const certificationList = resumeData?.certifications || [];

  // Helper for skill proficiency bar percentage calculation
  const getProficiencyWidth = (idx: number) => {
    const percentages = [98, 92, 88, 85, 82, 78, 75, 70];
    return percentages[idx % percentages.length];
  };

  // Template-specific paper container classes
  const getPaperClass = () => {
    switch (selectedTemplate) {
      case 'creative_dark':
        return 'bg-slate-950 text-slate-100 font-sans shadow-2xl border border-amber-500/30';
      case 'nordic':
        return 'bg-slate-50 text-slate-900 font-sans shadow-2xl';
      case 'classic':
        return 'bg-white text-slate-900 font-serif shadow-2xl';
      case 'minimal':
        return 'bg-white text-neutral-900 font-sans shadow-2xl';
      case 'sidebar_visual':
        return 'bg-white text-slate-900 font-sans shadow-2xl p-0 overflow-hidden';
      case 'infographic':
        return 'bg-white text-slate-900 font-sans shadow-2xl p-6 sm:p-10';
      case 'modern':
      case 'executive':
      case 'tech':
      default:
        return 'bg-white text-slate-900 font-sans shadow-2xl';
    }
  };

  const filteredTemplates = Object.values(TEMPLATES_META).filter(t => 
    categoryFilter === 'All' ? true : t.category === categoryFilter
  );

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col h-full relative">
      
      {/* Top Controls Toolbar */}
      <div className="flex flex-col space-y-3 pb-3 border-b border-slate-800">
        
        {/* Row 1: Mode Switcher, Infographics Toggle, Quick Print */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          
          {/* Toggle View Mode */}
          <div className="flex items-center space-x-1 bg-slate-800 p-1 rounded-xl border border-slate-700">
            <button
              onClick={() => setViewMode('paper')}
              className={`flex items-center space-x-1.5 px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                viewMode === 'paper'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Formatted Paper</span>
            </button>

            <button
              onClick={() => setViewMode('markdown')}
              className={`flex items-center space-x-1.5 px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                viewMode === 'markdown'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Code className="w-3.5 h-3.5" />
              <span>Markdown Editor</span>
            </button>
          </div>

          {/* Optional Infographics & Skill Gauges Toggle Switch */}
          <button
            id="toggle-infographics"
            onClick={() => setShowGraphicalMeters(!showGraphicalMeters)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center space-x-2 transition-all ${
              showGraphicalMeters
                ? 'bg-indigo-950/90 border-indigo-500/60 text-indigo-300 ring-1 ring-indigo-500/30'
                : 'bg-slate-800/90 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
            title="Toggle Infographics, KPI cards & visual progress bars"
          >
            <BarChart2 className={`w-3.5 h-3.5 ${showGraphicalMeters ? 'text-indigo-400' : 'text-slate-500'}`} />
            <span>Infographics & Skill Gauges:</span>
            <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
              showGraphicalMeters ? 'bg-indigo-600 text-white' : 'bg-slate-700 text-slate-400'
            }`}>
              {showGraphicalMeters ? 'ON' : 'OFF'}
            </span>
          </button>

          {/* Quick Actions */}
          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopy}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 text-xs flex items-center space-x-1 border border-slate-700"
              title="Copy raw markdown"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="hidden lg:inline">{copied ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              id="btn-export-pdf-direct"
              onClick={handleDownloadPdf}
              disabled={isPdfGenerating}
              className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-800 text-white text-xs font-semibold flex items-center space-x-1.5 shadow-sm transition-all"
              title="Download high-resolution PDF document"
            >
              {isPdfGenerating ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>{isPdfGenerating ? 'Generating PDF...' : 'Download PDF'}</span>
            </button>

            <button
              id="btn-print-resume"
              onClick={triggerBrowserPrint}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center space-x-1.5 border border-slate-700 transition-colors"
              title="Print via browser dialog"
            >
              <Printer className="w-3.5 h-3.5 text-indigo-400" />
              <span className="hidden sm:inline">Print</span>
            </button>
          </div>
        </div>

        {/* Row 2: Theme Navigation Bar & Quick Selectors */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-800/80">
          
          {/* Active Theme Display & Gallery Modal Trigger */}
          <div className="flex items-center space-x-2">
            <button
              id="btn-open-theme-gallery"
              onClick={() => setIsGalleryOpen(true)}
              className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center space-x-2 shadow-md transition-all ring-1 ring-indigo-400/40"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Theme Gallery ({Object.keys(TEMPLATES_META).length} Styles)</span>
              <span className="bg-indigo-900/80 text-indigo-200 text-[10px] px-2 py-0.5 rounded-full border border-indigo-400/30 ml-1">
                Active: {TEMPLATES_META[selectedTemplate].label}
              </span>
            </button>
          </div>

          {/* Quick Category Tabs & Inline Pills */}
          <div className="flex items-center space-x-1 overflow-x-auto no-scrollbar py-0.5">
            {(Object.keys(TEMPLATES_META) as ResumeTemplate[]).map((tmplKey) => (
              <button
                key={tmplKey}
                onClick={() => setSelectedTemplate(tmplKey)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all whitespace-nowrap flex items-center space-x-1 ${
                  selectedTemplate === tmplKey
                    ? 'bg-slate-100 text-slate-900 font-bold shadow-md'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700/60'
                }`}
              >
                <span>{TEMPLATES_META[tmplKey].label}</span>
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Theme Gallery Modal Drawer Overlay */}
      {isGalleryOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-150">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
                  <Palette className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white tracking-tight">Select Resume Theme Style</h2>
                  <p className="text-xs text-slate-400">Choose from 9 ATS-friendly, executive, modern and infographic layout designs</p>
                </div>
              </div>

              <button
                onClick={() => setIsGalleryOpen(false)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Category Filter Tabs */}
            <div className="px-5 py-3 border-b border-slate-800 bg-slate-900 flex flex-wrap gap-2">
              {(['All', 'Classic & Executive', 'Modern & Tech', 'Visual & Graphical'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    categoryFilter === cat
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
                  }`}
                >
                  {cat === 'All' ? `All Themes (${Object.keys(TEMPLATES_META).length})` : cat}
                </button>
              ))}
            </div>

            {/* Modal Theme Grid */}
            <div className="p-5 overflow-y-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTemplates.map((meta) => {
                const isSelected = selectedTemplate === meta.id;
                return (
                  <div
                    key={meta.id}
                    onClick={() => {
                      setSelectedTemplate(meta.id);
                      setIsGalleryOpen(false);
                    }}
                    className={`group relative p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-slate-800/90 border-indigo-500 shadow-lg ring-2 ring-indigo-500/50'
                        : 'bg-slate-950/50 border-slate-800 hover:border-slate-700 hover:bg-slate-800/40'
                    }`}
                  >
                    {/* Header Banner Preview Thumbnail Representation */}
                    <div className="space-y-3">
                      <div className={`h-12 rounded-lg bg-gradient-to-r ${meta.accentColor} p-2 flex items-center justify-between border border-white/10 shadow-inner`}>
                        <span className="text-xs font-bold text-white tracking-wide">{meta.label}</span>
                        {meta.atsFriendly && (
                          <span className="text-[9px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30 font-semibold">
                            ATS Friendly
                          </span>
                        )}
                      </div>

                      <div>
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors">
                            {meta.label}
                          </h3>
                          <span className="text-[10px] text-indigo-400 bg-indigo-950 px-2 py-0.5 rounded font-medium border border-indigo-800/60">
                            {meta.badge}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                          {meta.desc}
                        </p>
                      </div>
                    </div>

                    {/* Footer Select Action */}
                    <div className="pt-3 mt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                      <span className="text-[11px] text-slate-500 font-medium">{meta.category}</span>
                      {isSelected ? (
                        <span className="flex items-center space-x-1 text-emerald-400 font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Active Theme</span>
                        </span>
                      ) : (
                        <span className="text-indigo-400 font-semibold group-hover:translate-x-0.5 transition-transform">
                          Apply Theme →
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-800 bg-slate-950/60 flex justify-between items-center text-xs text-slate-400">
              <span className="flex items-center space-x-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-400" />
                <span>Tip: You can toggle Infographics & Skill Bars ON/OFF at any time!</span>
              </span>
              <button
                onClick={() => setIsGalleryOpen(false)}
                className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-semibold"
              >
                Close Gallery
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Main Content Render Area */}
      <div className="flex-1 overflow-y-auto mt-4 p-2 bg-slate-950/60 rounded-xl border border-slate-800/80">
        {viewMode === 'paper' ? (
          <div className="flex justify-center py-4">
            <div
              id="printable-resume-paper"
              className={`w-full max-w-[800px] min-h-[1050px] p-6 sm:p-10 rounded-lg transition-all ${getPaperClass()}`}
            >
              
              {/* Optional Banner Info when Infographics are OFF */}
              {!showGraphicalMeters && (
                <div className="mb-4 p-2.5 bg-slate-100/80 border border-slate-300 rounded-lg text-center text-[11px] text-slate-700 font-medium flex items-center justify-center space-x-2">
                  <BarChart2 className="w-3.5 h-3.5 text-slate-500" />
                  <span>Infographics & Skill Gauges: Disabled (Clean Text View for ATS compliance)</span>
                </div>
              )}

              {/* ============================================================== */}
              {/* THEME 1: SIDEBAR VISUAL (2-Column Split with Optional Skill Gauges) */}
              {/* ============================================================== */}
              {selectedTemplate === 'sidebar_visual' && (
                <div className="grid grid-cols-12 min-h-[1050px]">
                  
                  {/* Left Column Sidebar */}
                  <div className="col-span-12 sm:col-span-4 bg-slate-900 text-slate-100 p-6 space-y-6 flex flex-col justify-between">
                    <div className="space-y-6">
                      
                      {/* Name & Title Header */}
                      <div className="space-y-1.5 pt-2 border-b border-slate-800 pb-4">
                        <h2 className="text-xl font-extrabold text-white tracking-tight">{fullName}</h2>
                        <p className="text-xs text-indigo-300 font-semibold uppercase tracking-wider">{targetRole}</p>
                      </div>

                      {/* Contact Badges */}
                      <div className="space-y-2 text-xs text-slate-300">
                        {location && (
                          <div className="flex items-center space-x-2">
                            <MapPin className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" />
                            <span className="truncate">{location}</span>
                          </div>
                        )}
                        {email && (
                          <div className="flex items-center space-x-2">
                            <Mail className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" />
                            <span className="truncate">{email}</span>
                          </div>
                        )}
                        {phone && (
                          <div className="flex items-center space-x-2">
                            <Phone className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" />
                            <span>{phone}</span>
                          </div>
                        )}
                        {linkedin && (
                          <div className="flex items-center space-x-2">
                            <Linkedin className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" />
                            <span className="truncate">{linkedin}</span>
                          </div>
                        )}
                        {portfolio && (
                          <div className="flex items-center space-x-2">
                            <Globe className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" />
                            <span className="truncate">{portfolio}</span>
                          </div>
                        )}
                      </div>

                      {/* Technical Skills: Graphical Bars vs Plain Pills */}
                      <div className="space-y-3 pt-4 border-t border-slate-800">
                        <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-widest flex items-center space-x-1.5">
                          <BarChart2 className="w-3.5 h-3.5 text-indigo-400" />
                          <span>Technical Competencies</span>
                        </h3>

                        {showGraphicalMeters ? (
                          techSkills.slice(0, 6).map((skill, idx) => (
                            <div key={idx} className="space-y-1">
                              <div className="flex justify-between text-[11px] text-slate-200">
                                <span className="font-medium">{skill}</span>
                                <span className="text-indigo-400 font-semibold">{getProficiencyWidth(idx)}%</span>
                              </div>
                              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                                <div
                                  className="bg-gradient-to-r from-indigo-500 to-cyan-400 h-full rounded-full transition-all"
                                  style={{ width: `${getProficiencyWidth(idx)}%` }}
                                />
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="flex flex-wrap gap-1.5">
                            {techSkills.map((skill, idx) => (
                              <span key={idx} className="text-[11px] bg-slate-800 text-slate-200 px-2 py-0.5 rounded border border-slate-700">
                                {skill}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Education & Certs */}
                      {educationList.length > 0 && (
                        <div className="space-y-2 pt-4 border-t border-slate-800 text-xs">
                          <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-widest flex items-center space-x-1.5">
                            <GraduationCap className="w-3.5 h-3.5" />
                            <span>Education</span>
                          </h3>
                          {educationList.map((edu) => (
                            <div key={edu.id} className="space-y-0.5">
                              <p className="font-semibold text-slate-100">{edu.degree}</p>
                              <p className="text-[11px] text-slate-400">{edu.institution}, {edu.graduationYear}</p>
                            </div>
                          ))}
                        </div>
                      )}

                    </div>
                  </div>

                  {/* Right Column Main Body */}
                  <div className="col-span-12 sm:col-span-8 p-6 sm:p-8 space-y-6 bg-white text-slate-900">
                    
                    {/* Header Banner */}
                    <div className="border-b-2 border-indigo-600 pb-4">
                      <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{fullName}</h1>
                      <p className="text-sm font-semibold text-indigo-600 mt-1 uppercase tracking-wider">{targetRole}</p>
                    </div>

                    {/* Summary */}
                    <div className="space-y-2">
                      <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b border-slate-200 pb-1">
                        Professional Summary
                      </h2>
                      <p className="text-xs text-slate-700 leading-relaxed">{summary}</p>
                    </div>

                    {/* Work Experience */}
                    <div className="space-y-4">
                      <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b border-slate-200 pb-1 flex items-center space-x-1.5">
                        <Briefcase className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Professional Experience</span>
                      </h2>

                      <div className="space-y-4 pl-1">
                        {experienceList.map((exp) => (
                          <div key={exp.id} className="space-y-1.5 relative border-l-2 border-indigo-200 pl-4">
                            <div className="flex flex-wrap justify-between items-baseline">
                              <h3 className="text-xs font-bold text-slate-900">{exp.jobTitle}</h3>
                              <span className="text-[11px] text-indigo-600 font-semibold">{exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate}</span>
                            </div>
                            <p className="text-xs font-medium text-slate-600">{exp.companyName} — {exp.location}</p>
                            <ul className="list-disc list-outside ml-3 space-y-1 text-xs text-slate-700">
                              {exp.bullets.map((b, i) => (
                                <li key={i}>{b}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tools & Soft Skills */}
                    <div className="grid grid-cols-2 gap-4 pt-2">
                      <div>
                        <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-1 mb-2">Tools & Platforms</h3>
                        <div className="flex flex-wrap gap-1">
                          {toolSkills.map((t, idx) => (
                            <span key={idx} className="text-[10px] bg-slate-100 text-slate-800 px-2 py-0.5 rounded border border-slate-200 font-medium">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-1 mb-2">Leadership & Methodologies</h3>
                        <div className="flex flex-wrap gap-1">
                          {softSkills.map((s, idx) => (
                            <span key={idx} className="text-[10px] bg-indigo-50 text-indigo-900 px-2 py-0.5 rounded border border-indigo-200 font-medium">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              )}

              {/* ============================================================== */}
              {/* THEME 2: INFOGRAPHIC DASHBOARD (Optional Gauges & Metric Cards) */}
              {/* ============================================================== */}
              {selectedTemplate === 'infographic' && (
                <div className="space-y-6">
                  
                  {/* Hero Banner */}
                  <div className="bg-gradient-to-r from-indigo-900 via-blue-900 to-slate-900 text-white rounded-2xl p-6 shadow-md flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
                    <div className="flex-1 text-center sm:text-left space-y-1">
                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                        <h1 className="text-2xl font-extrabold text-white">{fullName}</h1>
                        <span className="text-[10px] bg-cyan-400/20 text-cyan-300 px-2.5 py-0.5 rounded-full border border-cyan-400/40 font-bold uppercase">
                          Infographic Profile
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-cyan-300">{targetRole}</p>
                      
                      <div className="flex flex-wrap justify-center sm:justify-start gap-x-4 gap-y-1 text-[11px] text-slate-300 pt-1">
                        <span>📍 {location}</span>
                        <span>✉️ {email}</span>
                        <span>📞 {phone}</span>
                        <span>🔗 {linkedin}</span>
                      </div>
                    </div>
                  </div>

                  {/* Optional Graphical Stat KPI Cards */}
                  {showGraphicalMeters && (
                    <div className="grid grid-cols-3 gap-3">
                      <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-3 text-center">
                        <p className="text-lg font-black text-indigo-950">7+ Yrs</p>
                        <p className="text-[10px] font-semibold text-indigo-600 uppercase">Track Record</p>
                      </div>
                      <div className="bg-cyan-50 border border-cyan-200 rounded-xl p-3 text-center">
                        <p className="text-lg font-black text-cyan-950">{techSkills.length + toolSkills.length}+</p>
                        <p className="text-[10px] font-semibold text-cyan-700 uppercase">Core Competencies</p>
                      </div>
                      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-center">
                        <p className="text-lg font-black text-emerald-950">100%</p>
                        <p className="text-[10px] font-semibold text-emerald-700 uppercase">ATS Verified</p>
                      </div>
                    </div>
                  )}

                  {/* Professional Summary */}
                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-1">
                    <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest flex items-center space-x-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Executive Brief</span>
                    </h2>
                    <p className="text-xs text-slate-700 leading-relaxed">{summary}</p>
                  </div>

                  {/* Technical Competencies: Gauges vs Text Pills */}
                  <div className="space-y-3">
                    <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b border-slate-200 pb-1 flex items-center space-x-1.5">
                      <BarChart2 className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Technical Competencies</span>
                    </h2>

                    {showGraphicalMeters ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {techSkills.map((skill, idx) => (
                          <div key={idx} className="bg-white p-2.5 rounded-lg border border-slate-200 space-y-1">
                            <div className="flex justify-between text-xs">
                              <span className="font-bold text-slate-900">{skill}</span>
                              <span className="font-bold text-indigo-600">{getProficiencyWidth(idx)}%</span>
                            </div>
                            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                              <div
                                className="bg-gradient-to-r from-indigo-600 to-cyan-500 h-full rounded-full"
                                style={{ width: `${getProficiencyWidth(idx)}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {techSkills.map((skill, idx) => (
                          <span key={idx} className="text-xs bg-slate-100 text-slate-800 px-3 py-1 rounded-lg border border-slate-200 font-medium">
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Experience Timeline */}
                  <div className="space-y-3">
                    <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b border-slate-200 pb-1 flex items-center space-x-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Career Achievements</span>
                    </h2>

                    <div className="space-y-4">
                      {experienceList.map((exp) => (
                        <div key={exp.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-2">
                          <div className="flex flex-wrap justify-between items-baseline border-b border-slate-100 pb-2">
                            <div>
                              <h3 className="text-xs font-bold text-slate-900">{exp.jobTitle}</h3>
                              <p className="text-[11px] font-semibold text-indigo-600">{exp.companyName} — {exp.location}</p>
                            </div>
                            <span className="text-[10px] bg-indigo-50 text-indigo-800 px-2 py-0.5 rounded font-semibold border border-indigo-200">
                              {exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate}
                            </span>
                          </div>
                          <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-slate-700">
                            {exp.bullets.map((b, i) => (
                              <li key={i}>{b}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Education & Certs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="space-y-2">
                      <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-1">Education</h3>
                      {educationList.map((edu) => (
                        <div key={edu.id} className="text-xs space-y-0.5">
                          <p className="font-bold text-slate-900">{edu.degree}</p>
                          <p className="text-slate-600">{edu.institution} ({edu.graduationYear})</p>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-1">Certifications</h3>
                      {certificationList.map((cert) => (
                        <div key={cert.id} className="text-xs space-y-0.5">
                          <p className="font-bold text-slate-900">{cert.name}</p>
                          <p className="text-slate-600">{cert.issuer} — {cert.year}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              )}

              {/* ============================================================== */}
              {/* THEME 3: CREATIVE DARK GOLD (Luxury Dark Canvas & Golden Accents) */}
              {/* ============================================================== */}
              {selectedTemplate === 'creative_dark' && (
                <div className="space-y-6">
                  
                  {/* Header Banner */}
                  <div className="border-b-2 border-amber-500/50 pb-5">
                    <div className="text-left space-y-1">
                      <h1 className="text-3xl font-black text-amber-400 tracking-tight uppercase">{fullName}</h1>
                      <p className="text-xs font-bold text-slate-300 tracking-wider uppercase">{targetRole}</p>
                      <div className="flex flex-wrap justify-start gap-x-3 text-[11px] text-slate-400 pt-1">
                        <span>{location}</span>
                        <span>•</span>
                        <span>{email}</span>
                        <span>•</span>
                        <span>{phone}</span>
                      </div>
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-1">
                    <h2 className="text-xs font-bold text-amber-400 uppercase tracking-widest">Executive Statement</h2>
                    <p className="text-xs text-slate-300 leading-relaxed">{summary}</p>
                  </div>

                  {/* Technical Skill Proficiency: Bars vs Text */}
                  <div className="space-y-3">
                    <h2 className="text-xs font-bold text-amber-400 uppercase tracking-widest border-b border-slate-800 pb-1">
                      Technical Competencies
                    </h2>
                    {showGraphicalMeters ? (
                      <div className="grid grid-cols-2 gap-3">
                        {techSkills.map((s, idx) => (
                          <div key={idx} className="space-y-1 bg-slate-900 p-2 rounded border border-slate-800">
                            <div className="flex justify-between text-[11px] text-slate-200">
                              <span>{s}</span>
                              <span className="text-amber-400 font-bold">{getProficiencyWidth(idx)}%</span>
                            </div>
                            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                              <div
                                className="bg-gradient-to-r from-amber-500 to-orange-400 h-full rounded-full"
                                style={{ width: `${getProficiencyWidth(idx)}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {techSkills.map((s, idx) => (
                          <span key={idx} className="text-xs bg-slate-900 text-amber-300 px-3 py-1 rounded border border-amber-500/30 font-medium">
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Experience */}
                  <div className="space-y-4">
                    <h2 className="text-xs font-bold text-amber-400 uppercase tracking-widest border-b border-slate-800 pb-1">
                      Professional Track Record
                    </h2>
                    {experienceList.map((exp) => (
                      <div key={exp.id} className="space-y-1 bg-slate-900 p-4 rounded-xl border border-slate-800">
                        <div className="flex justify-between items-baseline">
                          <h3 className="text-xs font-bold text-slate-100">{exp.jobTitle}</h3>
                          <span className="text-[11px] text-amber-400">{exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate}</span>
                        </div>
                        <p className="text-xs text-slate-400 font-medium">{exp.companyName} — {exp.location}</p>
                        <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-slate-300 pt-1">
                          {exp.bullets.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                </div>
              )}

              {/* ============================================================== */}
              {/* THEME 4: NORDIC MINIMALIST (Cool Slate Design) */}
              {/* ============================================================== */}
              {selectedTemplate === 'nordic' && (
                <div className="space-y-6">
                  <div className="pb-6 border-b border-slate-300">
                    <h1 className="text-3xl font-light text-slate-900 tracking-tight">{fullName}</h1>
                    <p className="text-xs font-semibold text-slate-600 mt-0.5 uppercase tracking-wider">{targetRole}</p>
                    <p className="text-xs text-slate-500 mt-1">{location} | {email} | {phone}</p>
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-200 pb-1">Summary</h2>
                    <p className="text-xs text-slate-700 leading-relaxed">{summary}</p>
                  </div>

                  <div className="space-y-3">
                    <h2 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-200 pb-1">Competencies</h2>
                    {showGraphicalMeters ? (
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        {techSkills.map((s, idx) => (
                          <div key={idx} className="flex justify-between items-center bg-slate-100 p-2 rounded border border-slate-200">
                            <span className="font-medium text-slate-800">{s}</span>
                            <span className="text-slate-900 font-bold tracking-widest">●●●●○</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {techSkills.map((s, idx) => (
                          <span key={idx} className="text-xs bg-slate-100 text-slate-800 px-2.5 py-1 rounded border border-slate-200 font-medium">
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="space-y-4">
                    <h2 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-200 pb-1">Experience</h2>
                    {experienceList.map((exp) => (
                      <div key={exp.id} className="space-y-1">
                        <div className="flex justify-between text-xs font-bold text-slate-900">
                          <span>{exp.jobTitle} — {exp.companyName}</span>
                          <span className="text-slate-500">{exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate}</span>
                        </div>
                        <ul className="list-disc ml-4 text-xs text-slate-700 space-y-1">
                          {exp.bullets.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ============================================================== */}
              {/* THEMES 5–9: STANDARD REACT-MARKDOWN WITH CUSTOM STYLED HEADERS */}
              {/* ============================================================== */}
              {['executive', 'modern', 'classic', 'minimal', 'tech'].includes(selectedTemplate) && (
                <div className="space-y-4">
                  <ReactMarkdown
                    components={{
                      h1: ({ children }) => (
                        <div className={`pb-3 mb-6 ${
                          selectedTemplate === 'modern'
                            ? 'border-b-2 border-indigo-600 bg-indigo-50/60 -mx-6 -mt-6 p-6 border-t-4'
                            : selectedTemplate === 'executive'
                            ? 'border-b-2 border-slate-900'
                            : selectedTemplate === 'tech'
                            ? 'border-b-2 border-emerald-600 font-mono'
                            : selectedTemplate === 'classic'
                            ? 'text-center border-b border-slate-400'
                            : 'border-b border-neutral-300'
                        }`}>
                          <h1 className="text-3xl font-extrabold tracking-tight uppercase text-slate-900">{children}</h1>
                        </div>
                      ),
                      h2: ({ children }) => (
                        <h2 className={`text-xs font-bold uppercase tracking-wider pb-1 mt-6 mb-3 border-b ${
                          selectedTemplate === 'modern' ? 'border-indigo-200 text-indigo-900' :
                          selectedTemplate === 'tech' ? 'border-emerald-500/40 text-emerald-950 font-mono' :
                          selectedTemplate === 'classic' ? 'border-black text-black font-serif' :
                          'border-slate-800 text-slate-900'
                        }`}>
                          {children}
                        </h2>
                      ),
                      h3: ({ children }) => <h3 className="text-xs font-bold text-slate-900 mt-3 mb-0.5">{children}</h3>,
                      p: ({ children }) => <p className="text-xs text-slate-700 leading-relaxed">{children}</p>,
                      ul: ({ children }) => <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-slate-700 leading-relaxed">{children}</ul>,
                      li: ({ children }) => <li className="leading-relaxed">{children}</li>,
                      strong: ({ children }) => <strong className="font-semibold text-slate-900">{children}</strong>,
                      em: ({ children }) => <em className="text-slate-600 font-medium not-italic">{children}</em>,
                    }}
                  >
                    {markdownContent}
                  </ReactMarkdown>

                  {/* Optional Graphical Skill Bars at Bottom of Standard Templates */}
                  {showGraphicalMeters && techSkills.length > 0 && (
                    <div className="mt-8 pt-4 border-t border-slate-200">
                      <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-3 flex items-center space-x-1.5">
                        <BarChart2 className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Visual Technical Competencies</span>
                      </h3>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {techSkills.map((s, idx) => (
                          <div key={idx} className="bg-slate-50 p-2 rounded border border-slate-200 text-xs">
                            <div className="flex justify-between font-semibold text-slate-800 mb-1">
                              <span>{s}</span>
                              <span className="text-indigo-600 text-[10px]">{getProficiencyWidth(idx)}%</span>
                            </div>
                            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                              <div
                                className="bg-indigo-600 h-full rounded-full"
                                style={{ width: `${getProficiencyWidth(idx)}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

            </div>
          </div>
        ) : (
          /* Raw Markdown Editor View */
          <div className="h-full flex flex-col space-y-2 p-2">
            <div className="flex justify-between items-center text-xs text-slate-400">
              <span>Direct Markdown Editor</span>
              <span>{markdownContent.length} characters</span>
            </div>
            <textarea
              rows={28}
              value={markdownContent}
              onChange={(e) => setMarkdownContent(e.target.value)}
              className="w-full h-full min-h-[600px] p-4 bg-slate-900 border border-slate-800 rounded-xl text-xs font-mono text-slate-100 focus:outline-none focus:border-indigo-500 leading-relaxed"
            />
          </div>
        )}
      </div>
    </div>
  );
};
