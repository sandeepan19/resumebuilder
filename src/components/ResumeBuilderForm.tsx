import React, { useState } from 'react';
import { FullResumeData, WorkExperienceItem, EducationItem, CertificationItem } from '../types';
import { 
  User, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Wrench, 
  Plus, 
  Trash2, 
  Sparkles, 
  Loader2, 
  HelpCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface ResumeBuilderFormProps {
  resumeData: FullResumeData;
  setResumeData: React.Dispatch<React.SetStateAction<FullResumeData>>;
  onGenerateFullResume: () => Promise<void>;
  isGenerating: boolean;
  onEnhanceSingleBullet?: (raw: string, callback: (enhanced: string) => void) => void;
}

export const ResumeBuilderForm: React.FC<ResumeBuilderFormProps> = ({
  resumeData,
  setResumeData,
  onGenerateFullResume,
  isGenerating,
  onEnhanceSingleBullet,
}) => {
  const [activeAccordion, setActiveAccordion] = useState<string>('contact');
  const [isPolishingSummary, setIsPolishingSummary] = useState(false);

  // Contact Info Handlers
  const handleContactChange = (field: keyof typeof resumeData.contact, value: string) => {
    setResumeData((prev) => ({
      ...prev,
      contact: {
        ...prev.contact,
        [field]: value,
      },
    }));
  };

  // Work Experience Handlers
  const addExperience = () => {
    const newItem: WorkExperienceItem = {
      id: `exp-${Date.now()}`,
      jobTitle: '',
      companyName: '',
      location: '',
      startDate: '',
      endDate: '',
      isCurrent: false,
      bullets: [''],
    };
    setResumeData((prev) => ({
      ...prev,
      experience: [...prev.experience, newItem],
    }));
  };

  const updateExperience = (id: string, field: keyof WorkExperienceItem, value: any) => {
    setResumeData((prev) => ({
      ...prev,
      experience: prev.experience.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp
      ),
    }));
  };

  const removeExperience = (id: string) => {
    setResumeData((prev) => ({
      ...prev,
      experience: prev.experience.filter((exp) => exp.id !== id),
    }));
  };

  const addBullet = (expId: string) => {
    setResumeData((prev) => ({
      ...prev,
      experience: prev.experience.map((exp) =>
        exp.id === expId ? { ...exp, bullets: [...exp.bullets, ''] } : exp
      ),
    }));
  };

  const updateBullet = (expId: string, index: number, value: string) => {
    setResumeData((prev) => ({
      ...prev,
      experience: prev.experience.map((exp) => {
        if (exp.id !== expId) return exp;
        const newBullets = [...exp.bullets];
        newBullets[index] = value;
        return { ...exp, bullets: newBullets };
      }),
    }));
  };

  const removeBullet = (expId: string, index: number) => {
    setResumeData((prev) => ({
      ...prev,
      experience: prev.experience.map((exp) => {
        if (exp.id !== expId) return exp;
        const newBullets = exp.bullets.filter((_, i) => i !== index);
        return { ...exp, bullets: newBullets.length ? newBullets : [''] };
      }),
    }));
  };

  // Education Handlers
  const addEducation = () => {
    const newEdu: EducationItem = {
      id: `edu-${Date.now()}`,
      degree: '',
      institution: '',
      location: '',
      graduationYear: '',
    };
    setResumeData((prev) => ({
      ...prev,
      education: [...prev.education, newEdu],
    }));
  };

  const updateEducation = (id: string, field: keyof EducationItem, value: string) => {
    setResumeData((prev) => ({
      ...prev,
      education: prev.education.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu
      ),
    }));
  };

  const removeEducation = (id: string) => {
    setResumeData((prev) => ({
      ...prev,
      education: prev.education.filter((edu) => edu.id !== id),
    }));
  };

  // Certifications Handlers
  const addCertification = () => {
    const newCert: CertificationItem = {
      id: `cert-${Date.now()}`,
      name: '',
      issuer: '',
      year: '',
    };
    setResumeData((prev) => ({
      ...prev,
      certifications: [...prev.certifications, newCert],
    }));
  };

  const updateCertification = (id: string, field: keyof CertificationItem, value: string) => {
    setResumeData((prev) => ({
      ...prev,
      certifications: prev.certifications.map((cert) =>
        cert.id === id ? { ...cert, [field]: value } : cert
      ),
    }));
  };

  const removeCertification = (id: string) => {
    setResumeData((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((cert) => cert.id !== id),
    }));
  };

  // Skill Helper (comma separated)
  const handleSkillsChange = (category: keyof typeof resumeData.skills, rawValue: string) => {
    const array = rawValue.split(',').map((s) => s.trim()).filter(Boolean);
    setResumeData((prev) => ({
      ...prev,
      skills: {
        ...prev.skills,
        [category]: array,
      },
    }));
  };

  const toggleAccordion = (section: string) => {
    setActiveAccordion(activeAccordion === section ? '' : section);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner Action */}
      <div className="bg-gradient-to-r from-indigo-900/60 via-slate-900 to-slate-900 border border-indigo-500/30 rounded-2xl p-5 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
              <h2 className="text-lg font-bold text-white">Mode A: Full AI Resume Builder</h2>
            </div>
            <p className="text-xs text-slate-300 mt-1 max-w-xl">
              Fill in your core career basics below or click <strong className="text-indigo-300">"Generate AI Resume"</strong> to let Gemini craft an ATS-optimized, metric-driven resume.
            </p>
          </div>
          <button
            id="btn-generate-ai-resume"
            onClick={onGenerateFullResume}
            disabled={isGenerating}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition-all transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span>Crafting Resume with AI...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Generate Full AI Resume</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Accordion 1: Target Role & Contact Info */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
        <button
          onClick={() => toggleAccordion('contact')}
          className="w-full flex items-center justify-between p-4 bg-slate-800/50 hover:bg-slate-800 transition-colors text-left"
        >
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <User className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-100">1. Target Role & Contact Information</h3>
              <p className="text-xs text-slate-400">FullName, Role, Email, LinkedIn & Experience Level</p>
            </div>
          </div>
          {activeAccordion === 'contact' ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </button>

        {activeAccordion === 'contact' && (
          <div className="p-5 space-y-4 border-t border-slate-800/80 bg-slate-900/50">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Target Job Title / Role *</label>
                <input
                  type="text"
                  placeholder="e.g. Senior Software Engineer, Lead PM"
                  value={resumeData.contact.targetRole}
                  onChange={(e) => handleContactChange('targetRole', e.target.value)}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Experience Level</label>
                <select
                  value={resumeData.contact.experienceLevel}
                  onChange={(e) => handleContactChange('experienceLevel', e.target.value as any)}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                >
                  <option value="Entry Level">Entry Level (0–2 yrs)</option>
                  <option value="Mid-Level">Mid-Level (3–5 yrs)</option>
                  <option value="Senior">Senior (6–10 yrs)</option>
                  <option value="Executive">Executive / Director (10+ yrs)</option>
                  <option value="Career Changer">Career Changer / Switcher</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Alex Morgan"
                  value={resumeData.contact.fullName}
                  onChange={(e) => handleContactChange('fullName', e.target.value)}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">City, State / Country</label>
                <input
                  type="text"
                  placeholder="e.g. San Francisco, CA"
                  value={resumeData.contact.location}
                  onChange={(e) => handleContactChange('location', e.target.value)}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Email Address</label>
                <input
                  type="email"
                  placeholder="e.g. alex.morgan@example.com"
                  value={resumeData.contact.email}
                  onChange={(e) => handleContactChange('email', e.target.value)}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Phone Number</label>
                <input
                  type="text"
                  placeholder="e.g. (415) 890-2341"
                  value={resumeData.contact.phone}
                  onChange={(e) => handleContactChange('phone', e.target.value)}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">LinkedIn URL</label>
                <input
                  type="text"
                  placeholder="e.g. linkedin.com/in/alexmorgan"
                  value={resumeData.contact.linkedin}
                  onChange={(e) => handleContactChange('linkedin', e.target.value)}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Portfolio / Website URL</label>
                <input
                  type="text"
                  placeholder="e.g. alexmorgan.dev"
                  value={resumeData.contact.portfolio}
                  onChange={(e) => handleContactChange('portfolio', e.target.value)}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Accordion 2: Professional Summary */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
        <button
          onClick={() => toggleAccordion('summary')}
          className="w-full flex items-center justify-between p-4 bg-slate-800/50 hover:bg-slate-800 transition-colors text-left"
        >
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-100">2. Professional Summary</h3>
              <p className="text-xs text-slate-400">3–4 punchy sentences highlighting core value proposition</p>
            </div>
          </div>
          {activeAccordion === 'summary' ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </button>

        {activeAccordion === 'summary' && (
          <div className="p-5 space-y-3 border-t border-slate-800/80 bg-slate-900/50">
            <div className="flex justify-between items-center">
              <label className="block text-xs font-medium text-slate-300">High-Impact Summary Text</label>
            </div>
            <textarea
              rows={4}
              value={resumeData.summary}
              onChange={(e) => setResumeData((prev) => ({ ...prev, summary: e.target.value }))}
              placeholder="Results-driven Senior Engineer with 7+ years of experience leading high-throughput cloud architectures..."
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-slate-100 focus:outline-none focus:border-indigo-500 leading-relaxed"
            />
            <p className="text-[11px] text-slate-400">
              💡 <strong>Tip:</strong> Keep it 3-4 sentences targeting your target role with years of experience and key measurable achievements.
            </p>
          </div>
        )}
      </div>

      {/* Accordion 3: Work Experience (X-Y-Z Bullets) */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
        <button
          onClick={() => toggleAccordion('experience')}
          className="w-full flex items-center justify-between p-4 bg-slate-800/50 hover:bg-slate-800 transition-colors text-left"
        >
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Briefcase className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-100">3. Work Experience ({resumeData.experience.length} roles)</h3>
              <p className="text-xs text-slate-400">X-Y-Z Formula (*Accomplished [X], measured by [Y], by doing [Z]*)</p>
            </div>
          </div>
          {activeAccordion === 'experience' ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </button>

        {activeAccordion === 'experience' && (
          <div className="p-5 space-y-6 border-t border-slate-800/80 bg-slate-900/50">
            {resumeData.experience.map((exp, expIdx) => (
              <div key={exp.id} className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4 space-y-4 relative">
                <div className="flex justify-between items-center pb-2 border-b border-slate-700/50">
                  <span className="text-xs font-semibold text-indigo-300">
                    Role #{expIdx + 1}
                  </span>
                  <button
                    onClick={() => removeExperience(exp.id)}
                    className="text-xs text-rose-400 hover:text-rose-300 flex items-center space-x-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove Role</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Job Title</label>
                    <input
                      type="text"
                      placeholder="e.g. Senior Software Engineer"
                      value={exp.jobTitle}
                      onChange={(e) => updateExperience(exp.id, 'jobTitle', e.target.value)}
                      className="w-full px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Company Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Apex Cloud Solutions"
                      value={exp.companyName}
                      onChange={(e) => updateExperience(exp.id, 'companyName', e.target.value)}
                      className="w-full px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Location</label>
                    <input
                      type="text"
                      placeholder="e.g. San Francisco, CA (Hybrid)"
                      value={exp.location}
                      onChange={(e) => updateExperience(exp.id, 'location', e.target.value)}
                      className="w-full px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">Start Date</label>
                      <input
                        type="text"
                        placeholder="e.g. Mar 2022"
                        value={exp.startDate}
                        onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                        className="w-full px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">End Date</label>
                      <input
                        type="text"
                        placeholder={exp.isCurrent ? 'Present' : 'e.g. Present'}
                        disabled={exp.isCurrent}
                        value={exp.isCurrent ? 'Present' : exp.endDate}
                        onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                        className="w-full px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-indigo-500 disabled:opacity-50"
                      />
                    </div>
                  </div>
                </div>

                {/* Bullets */}
                <div className="space-y-2 pt-2">
                  <div className="flex justify-between items-center">
                    <label className="block text-xs font-semibold text-slate-300">
                      Impact Bullets (X-Y-Z Formula)
                    </label>
                    <button
                      onClick={() => addBullet(exp.id)}
                      className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center space-x-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Bullet</span>
                    </button>
                  </div>

                  {exp.bullets.map((bullet, bIdx) => (
                    <div key={bIdx} className="flex items-start space-x-2">
                      <span className="text-slate-500 font-bold mt-2 text-xs">•</span>
                      <textarea
                        rows={2}
                        value={bullet}
                        onChange={(e) => updateBullet(exp.id, bIdx, e.target.value)}
                        placeholder="e.g. Architected micro-frontend using React, reducing platform load times by 38% for 500k monthly active users."
                        className="flex-1 px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-indigo-500 leading-relaxed"
                      />
                      <button
                        onClick={() => removeBullet(exp.id, bIdx)}
                        className="text-slate-500 hover:text-rose-400 mt-2 p-1"
                        title="Remove bullet"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <button
              onClick={addExperience}
              className="w-full py-2.5 border-2 border-dashed border-slate-700 hover:border-indigo-500/60 rounded-xl text-xs font-semibold text-slate-300 hover:text-indigo-300 flex items-center justify-center space-x-2 transition-colors"
            >
              <Plus className="w-4 h-4 text-indigo-400" />
              <span>Add Work Experience Role</span>
            </button>
          </div>
        )}
      </div>

      {/* Accordion 4: Skills & Competencies */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
        <button
          onClick={() => toggleAccordion('skills')}
          className="w-full flex items-center justify-between p-4 bg-slate-800/50 hover:bg-slate-800 transition-colors text-left"
        >
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Wrench className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-100">4. Core Competencies & Skills</h3>
              <p className="text-xs text-slate-400">Hard Skills, Tools & Platforms, Soft Skills</p>
            </div>
          </div>
          {activeAccordion === 'skills' ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </button>

        {activeAccordion === 'skills' && (
          <div className="p-5 space-y-4 border-t border-slate-800/80 bg-slate-900/50">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Technical / Hard Skills (comma separated)
              </label>
              <input
                type="text"
                placeholder="TypeScript, React, Node.js, Python, PostgreSQL, GraphQL"
                value={resumeData.skills.technical.join(', ')}
                onChange={(e) => handleSkillsChange('technical', e.target.value)}
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Tools, Platforms & Frameworks (comma separated)
              </label>
              <input
                type="text"
                placeholder="Docker, Kubernetes, GCP, Git, Vite, Datadog, Figma"
                value={resumeData.skills.tools.join(', ')}
                onChange={(e) => handleSkillsChange('tools', e.target.value)}
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Methodologies / Soft Skills (comma separated)
              </label>
              <input
                type="text"
                placeholder="Technical Leadership, System Architecture, Agile/Scrum, Mentorship"
                value={resumeData.skills.soft.join(', ')}
                onChange={(e) => handleSkillsChange('soft', e.target.value)}
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        )}
      </div>

      {/* Accordion 5: Education & Certifications */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
        <button
          onClick={() => toggleAccordion('education')}
          className="w-full flex items-center justify-between p-4 bg-slate-800/50 hover:bg-slate-800 transition-colors text-left"
        >
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
              <GraduationCap className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-100">5. Education & Certifications</h3>
              <p className="text-xs text-slate-400">Degrees, Institutions & Credentials</p>
            </div>
          </div>
          {activeAccordion === 'education' ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </button>

        {activeAccordion === 'education' && (
          <div className="p-5 space-y-6 border-t border-slate-800/80 bg-slate-900/50">
            {/* Education List */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Education Degrees</h4>
                <button
                  onClick={addEducation}
                  className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center space-x-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Degree</span>
                </button>
              </div>

              {resumeData.education.map((edu) => (
                <div key={edu.id} className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3 grid grid-cols-1 sm:grid-cols-2 gap-3 relative">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Degree Name</label>
                    <input
                      type="text"
                      placeholder="e.g. B.S. in Computer Science"
                      value={edu.degree}
                      onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">University / Institution</label>
                    <input
                      type="text"
                      placeholder="e.g. UC Berkeley"
                      value={edu.institution}
                      onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">City, State</label>
                    <input
                      type="text"
                      placeholder="e.g. Berkeley, CA"
                      value={edu.location}
                      onChange={(e) => updateEducation(edu.id, 'location', e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-100"
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1">
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">Graduation Year</label>
                      <input
                        type="text"
                        placeholder="e.g. 2018"
                        value={edu.graduationYear}
                        onChange={(e) => updateEducation(edu.id, 'graduationYear', e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-100"
                      />
                    </div>
                    <button
                      onClick={() => removeEducation(edu.id)}
                      className="text-rose-400 hover:text-rose-300 p-1.5 mt-4"
                      title="Delete education"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="space-y-4 pt-4 border-t border-slate-800">
              <div className="flex justify-between items-center">
                <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Certifications & Licenses</h4>
                <button
                  onClick={addCertification}
                  className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center space-x-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Certification</span>
                </button>
              </div>

              {resumeData.certifications.map((cert) => (
                <div key={cert.id} className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-3 grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Certification Name</label>
                    <input
                      type="text"
                      placeholder="e.g. AWS Solutions Architect"
                      value={cert.name}
                      onChange={(e) => updateCertification(cert.id, 'name', e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Issuing Organization</label>
                    <input
                      type="text"
                      placeholder="e.g. Amazon Web Services"
                      value={cert.issuer}
                      onChange={(e) => updateCertification(cert.id, 'issuer', e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-100"
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1">
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">Year</label>
                      <input
                        type="text"
                        placeholder="e.g. 2023"
                        value={cert.year}
                        onChange={(e) => updateCertification(cert.id, 'year', e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-100"
                      />
                    </div>
                    <button
                      onClick={() => removeCertification(cert.id)}
                      className="text-rose-400 hover:text-rose-300 p-1.5"
                      title="Delete certification"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
