export type ActiveTab = 'builder' | 'optimizer' | 'enhancer' | 'coach' | 'templates';

export type ResumeTemplate = 
  | 'executive' 
  | 'modern' 
  | 'classic' 
  | 'minimal' 
  | 'tech' 
  | 'sidebar_visual' 
  | 'infographic' 
  | 'creative_dark' 
  | 'nordic';

export interface ContactInfo {
  fullName: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  portfolio: string;
  targetRole: string;
  experienceLevel: 'Entry Level' | 'Mid-Level' | 'Senior' | 'Executive' | 'Career Changer';
}

export interface WorkExperienceItem {
  id: string;
  jobTitle: string;
  companyName: string;
  location: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  bullets: string[];
}

export interface SkillCategory {
  technical: string[];
  tools: string[];
  soft: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  graduationYear: string;
  honors?: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  year: string;
}

export interface FullResumeData {
  contact: ContactInfo;
  summary: string;
  skills: SkillCategory;
  experience: WorkExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
}

export interface AtsAnalysisResult {
  atsScore: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  keywordDensityRating: string;
  weakBullets: {
    original: string;
    issue: string;
    suggestedRewrite: string;
  }[];
  tailoredSummary: string;
  topRecommendations: string[];
  optimizedResumeMarkdown: string;
}

export interface BulletEnhanceResult {
  metricFocused: string;
  leadershipFocused: string;
  conciseDirect: string;
  actionVerbUsed: string;
  keyTakeaway: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
}
