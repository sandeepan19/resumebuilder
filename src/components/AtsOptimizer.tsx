import React, { useState } from 'react';
import { AtsAnalysisResult } from '../types';
import { SAMPLE_JOB_DESCRIPTIONS } from '../data/sampleResumes';
import { 
  Target, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Loader2, 
  ArrowRight, 
  FileText,
  Percent,
  Check,
  Zap,
  TrendingUp,
  RotateCcw
} from 'lucide-react';

interface AtsOptimizerProps {
  currentResumeMarkdown: string;
  onApplyOptimizedResume: (newMarkdown: string) => void;
}

export const AtsOptimizer: React.FC<AtsOptimizerProps> = ({
  currentResumeMarkdown,
  onApplyOptimizedResume,
}) => {
  const [jobDescription, setJobDescription] = useState<string>(
    SAMPLE_JOB_DESCRIPTIONS.software_engineer_jd.jd
  );
  const [targetRole, setTargetRole] = useState<string>(
    SAMPLE_JOB_DESCRIPTIONS.software_engineer_jd.title
  );
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AtsAnalysisResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [applied, setApplied] = useState(false);

  const handleRunAnalysis = async () => {
    if (!jobDescription.trim()) {
      setErrorMsg('Please paste a target Job Description to perform ATS gap analysis.');
      return;
    }
    if (!currentResumeMarkdown.trim()) {
      setErrorMsg('Please build or paste a resume first in the Builder tab.');
      return;
    }

    setErrorMsg(null);
    setIsAnalyzing(true);
    setApplied(false);

    try {
      const response = await fetch('/api/ai/optimize-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeMarkdown: currentResumeMarkdown,
          jobDescription,
          targetRole,
        }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Failed to analyze resume');
      }

      const result: AtsAnalysisResult = await response.json();
      setAnalysisResult(result);
    } catch (err: any) {
      setErrorMsg(err.message || 'An error occurred during analysis.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleApplyTailored = () => {
    if (analysisResult?.optimizedResumeMarkdown) {
      onApplyOptimizedResume(analysisResult.optimizedResumeMarkdown);
      setApplied(true);
    }
  };

  const loadSampleJd = () => {
    setJobDescription(SAMPLE_JOB_DESCRIPTIONS.software_engineer_jd.jd);
    setTargetRole(SAMPLE_JOB_DESCRIPTIONS.software_engineer_jd.title);
  };

  return (
    <div className="space-y-6">
      {/* Mode B Header */}
      <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl p-5 shadow-lg relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <Target className="w-5 h-5 text-emerald-400" />
              <h2 className="text-lg font-bold text-white">Mode B: ATS Gap Analysis & Resume Tailoring</h2>
            </div>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl">
              Paste your target Job Description below. Gemini AI will calculate your ATS Keyword Match Score, audit missing high-impact terms, highlight weak bullet points, and generate a 100% tailored resume draft.
            </p>
          </div>
          <button
            onClick={loadSampleJd}
            className="text-xs text-emerald-400 hover:text-emerald-300 underline font-medium"
          >
            Load Sample Tech Job Description
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-300 text-xs flex items-center space-x-2">
          <AlertTriangle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Input Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Job Description Input */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-semibold text-slate-200">Target Job Description (JD)</label>
              <span className="text-[10px] text-slate-400">{jobDescription.length} characters</span>
            </div>
            <input
              type="text"
              placeholder="Target Job Title (e.g., Senior Software Engineer)"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              className="w-full mb-3 px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
            />
            <textarea
              rows={10}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste full job description requirements, responsibilities, and qualifications here..."
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-emerald-500 font-mono text-[11px] leading-relaxed"
            />
          </div>

          <button
            id="btn-run-ats-analysis"
            onClick={handleRunAnalysis}
            disabled={isAnalyzing}
            className="w-full mt-4 inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold text-sm shadow-md transition-all disabled:opacity-50"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Analyzing ATS Keywords & Gaps...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Run ATS Match & Tailor Resume</span>
              </>
            )}
          </button>
        </div>

        {/* Current Resume Snapshot View */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-semibold text-slate-200">Current Resume Snapshot</label>
              <span className="text-[10px] text-indigo-400">Ready for Analysis</span>
            </div>
            <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 max-h-[300px] overflow-y-auto text-[11px] text-slate-300 font-mono whitespace-pre-wrap leading-relaxed">
              {currentResumeMarkdown || 'No resume content loaded yet. Switch to Builder tab or load sample.'}
            </div>
          </div>
          <p className="text-[11px] text-slate-400">
            ResuMate AI will cross-reference terms from your resume against the target JD requirements to identify missing skills and optimize bullet phrasing.
          </p>
        </div>
      </div>

      {/* Analysis Results Display */}
      {analysisResult && (
        <div className="space-y-6 pt-4 border-t border-slate-800">
          
          {/* Top Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            {/* Score Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center space-x-4">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-extrabold ${
                analysisResult.atsScore >= 80
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                  : analysisResult.atsScore >= 60
                  ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                  : 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
              }`}>
                {analysisResult.atsScore}%
              </div>
              <div>
                <span className="text-xs text-slate-400 uppercase font-semibold">ATS Match Fit</span>
                <p className="text-sm font-bold text-white mt-0.5">
                  {analysisResult.atsScore >= 80
                    ? 'High Match Fit'
                    : analysisResult.atsScore >= 60
                    ? 'Moderate Fit (Optimization Needed)'
                    : 'Low Match Fit'}
                </p>
              </div>
            </div>

            {/* Keyword Density Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center space-x-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-slate-400 uppercase font-semibold">Keyword Density</span>
                <p className="text-sm font-bold text-white mt-0.5">
                  {analysisResult.keywordDensityRating}
                </p>
              </div>
            </div>

            {/* Missing Keywords Count */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center space-x-4">
              <div className="w-12 h-12 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center">
                <XCircle className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-slate-400 uppercase font-semibold">Missing ATS Keywords</span>
                <p className="text-sm font-bold text-rose-300 mt-0.5">
                  {analysisResult.missingKeywords.length} Critical Terms Gaps
                </p>
              </div>
            </div>
          </div>

          {/* Keywords Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Matched Keywords */}
            <div className="bg-slate-900 border border-emerald-500/20 rounded-xl p-5 space-y-3">
              <div className="flex items-center space-x-2 text-emerald-400 font-semibold text-xs">
                <CheckCircle2 className="w-4 h-4" />
                <span>Matched ATS Keywords ({analysisResult.matchedKeywords.length})</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {analysisResult.matchedKeywords.map((kw, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded-md text-[11px] font-medium text-emerald-300"
                  >
                    ✓ {kw}
                  </span>
                ))}
              </div>
            </div>

            {/* Missing Keywords */}
            <div className="bg-slate-900 border border-rose-500/20 rounded-xl p-5 space-y-3">
              <div className="flex items-center space-x-2 text-rose-400 font-semibold text-xs">
                <XCircle className="w-4 h-4" />
                <span>Missing / Critical ATS Terms ({analysisResult.missingKeywords.length})</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {analysisResult.missingKeywords.map((kw, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 bg-rose-500/10 border border-rose-500/30 rounded-md text-[11px] font-medium text-rose-300"
                  >
                    + {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Tailored Professional Summary Recommendation */}
          {analysisResult.tailoredSummary && (
            <div className="bg-slate-900 border border-indigo-500/30 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-indigo-300 font-semibold text-xs">
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                  <span>Tailored Professional Summary for this JD</span>
                </div>
              </div>
              <p className="text-xs text-slate-200 bg-slate-950 p-3 rounded-lg border border-slate-800 leading-relaxed italic">
                "{analysisResult.tailoredSummary}"
              </p>
            </div>
          )}

          {/* Weak Bullet Rewrites */}
          {analysisResult.weakBullets && analysisResult.weakBullets.length > 0 && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
              <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center space-x-2">
                <Zap className="w-4 h-4 text-amber-400" />
                <span>High-Impact Bullet Point Rewrites ({analysisResult.weakBullets.length})</span>
              </h3>

              <div className="space-y-3">
                {analysisResult.weakBullets.map((item, idx) => (
                  <div key={idx} className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3 space-y-2">
                    <div className="text-[11px] text-rose-300 bg-rose-500/10 p-2 rounded border border-rose-500/20">
                      <strong className="text-rose-400">Original:</strong> "{item.original}"
                      <div className="text-[10px] text-slate-400 mt-1 font-sans">
                        Issue: {item.issue}
                      </div>
                    </div>

                    <div className="text-[11px] text-emerald-300 bg-emerald-500/10 p-2 rounded border border-emerald-500/20">
                      <strong className="text-emerald-400">ATS Optimized rewrite:</strong> "{item.suggestedRewrite}"
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Apply Tailored Resume Call To Action */}
          <div className="bg-gradient-to-r from-emerald-900/40 via-slate-900 to-indigo-900/40 border border-emerald-500/40 rounded-xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="text-sm font-bold text-white">Apply 100% Tailored Resume Draft</h4>
              <p className="text-xs text-slate-300 mt-0.5">
                Overwrites your working draft with all missing keywords integrated and bullet points rewritten for max ATS score.
              </p>
            </div>

            <button
              onClick={handleApplyTailored}
              disabled={applied}
              className={`px-5 py-2.5 rounded-xl font-semibold text-xs transition-all flex items-center space-x-2 ${
                applied
                  ? 'bg-emerald-600 text-white cursor-default'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold shadow-lg shadow-emerald-500/20'
              }`}
            >
              {applied ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Tailored Resume Applied!</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Apply Tailored Resume</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
