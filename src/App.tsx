import React, { useState, useEffect } from 'react';
import { ActiveTab, FullResumeData, ResumeTemplate } from './types';
import { SAMPLE_RESUMES } from './data/sampleResumes';
import { resumeToMarkdown } from './utils/markdownParser';
import { Navbar } from './components/Navbar';
import { ResumeBuilderForm } from './components/ResumeBuilderForm';
import { AtsOptimizer } from './components/AtsOptimizer';
import { BulletEnhancer } from './components/BulletEnhancer';
import { CareerCoachChat } from './components/CareerCoachChat';
import { ResumePreview } from './components/ResumePreview';

import { exportResumeToPdf, triggerBrowserPrint } from './utils/pdfExport';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('builder');
  const [selectedTemplate, setSelectedTemplate] = useState<ResumeTemplate>('executive');
  
  // Default to Software Engineer sample so the user immediately sees a populated, high-impact resume on first visit!
  const [resumeData, setResumeData] = useState<FullResumeData>(
    SAMPLE_RESUMES.software_engineer.data
  );
  const [markdownContent, setMarkdownContent] = useState<string>(
    resumeToMarkdown(SAMPLE_RESUMES.software_engineer.data)
  );

  const [isGenerating, setIsGenerating] = useState(false);

  // Sync structured form state -> markdown when resumeData changes
  useEffect(() => {
    const newMd = resumeToMarkdown(resumeData);
    setMarkdownContent(newMd);
  }, [resumeData]);

  // Load sample resume handler
  const handleLoadSample = () => {
    setResumeData(SAMPLE_RESUMES.software_engineer.data);
    setMarkdownContent(resumeToMarkdown(SAMPLE_RESUMES.software_engineer.data));
  };

  // Clear all fields handler
  const handleClear = () => {
    const emptyData: FullResumeData = {
      contact: {
        fullName: '',
        location: '',
        phone: '',
        email: '',
        linkedin: '',
        portfolio: '',
        targetRole: '',
        experienceLevel: 'Mid-Level',
      },
      summary: '',
      skills: { technical: [], tools: [], soft: [] },
      experience: [
        {
          id: 'exp-1',
          jobTitle: '',
          companyName: '',
          location: '',
          startDate: '',
          endDate: '',
          isCurrent: false,
          bullets: [''],
        },
      ],
      education: [
        {
          id: 'edu-1',
          degree: '',
          institution: '',
          location: '',
          graduationYear: '',
        },
      ],
      certifications: [],
    };
    setResumeData(emptyData);
    setMarkdownContent(resumeToMarkdown(emptyData));
  };

  // Generate full AI resume via backend Gemini API
  const handleGenerateFullResume = async () => {
    setIsGenerating(true);
    try {
      const response = await fetch('/api/ai/generate-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: resumeData.contact.fullName,
          location: resumeData.contact.location,
          phone: resumeData.contact.phone,
          email: resumeData.contact.email,
          linkedin: resumeData.contact.linkedin,
          portfolio: resumeData.contact.portfolio,
          targetRole: resumeData.contact.targetRole,
          experienceLevel: resumeData.contact.experienceLevel,
          workHistory: resumeData.experience,
          skills: resumeData.skills,
          education: resumeData.education,
          certifications: resumeData.certifications,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate AI resume');
      }

      const data = await response.json();
      if (data.markdown) {
        setMarkdownContent(data.markdown);
      }
    } catch (err: any) {
      console.error('Error generating AI resume:', err);
      alert('Error generating AI resume: ' + err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  // Export raw markdown
  const handleExportMarkdown = () => {
    navigator.clipboard.writeText(markdownContent);
    alert('Resume Markdown copied to clipboard!');
  };

  // Print PDF View with direct PDF download fallback
  const handlePrintPdf = async () => {
    try {
      const fileName = `${(resumeData.contact.fullName || 'Resume').replace(/\s+/g, '_')}_CV.pdf`;
      await exportResumeToPdf('printable-resume-paper', fileName);
    } catch (err) {
      console.warn('PDF export error, falling back to browser print dialog:', err);
      triggerBrowserPrint();
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedTemplate={selectedTemplate}
        setSelectedTemplate={setSelectedTemplate}
        onLoadSample={handleLoadSample}
        onClear={handleClear}
        onExportMarkdown={handleExportMarkdown}
        onPrintPdf={handlePrintPdf}
        hasResumeData={Boolean(resumeData.contact.fullName)}
      />

      {/* Main Workspace Layout: Side-by-Side Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Active Mode Workspace (Builder / ATS Optimizer / Enhancer / Coach) */}
        <div className="lg:col-span-6 xl:col-span-6 space-y-6">
          {activeTab === 'builder' && (
            <ResumeBuilderForm
              resumeData={resumeData}
              setResumeData={setResumeData}
              onGenerateFullResume={handleGenerateFullResume}
              isGenerating={isGenerating}
            />
          )}

          {activeTab === 'optimizer' && (
            <AtsOptimizer
              currentResumeMarkdown={markdownContent}
              onApplyOptimizedResume={(newMd) => {
                setMarkdownContent(newMd);
                setActiveTab('builder');
              }}
            />
          )}

          {activeTab === 'enhancer' && <BulletEnhancer />}

          {activeTab === 'coach' && (
            <CareerCoachChat currentResumeMarkdown={markdownContent} />
          )}
        </div>

        {/* Right Column: Live Rendered Resume Preview Paper */}
        <div className="lg:col-span-6 xl:col-span-6 h-full min-h-[700px]">
          <ResumePreview
            markdownContent={markdownContent}
            setMarkdownContent={setMarkdownContent}
            selectedTemplate={selectedTemplate}
            setSelectedTemplate={setSelectedTemplate}
            onPrintPdf={handlePrintPdf}
            resumeData={resumeData}
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 py-4 text-center text-xs text-slate-500 print:hidden">
        ResuMate AI — ATS Resume Builder & Career Coach powered by Gemini 3.6 Flash
      </footer>
    </div>
  );
}
