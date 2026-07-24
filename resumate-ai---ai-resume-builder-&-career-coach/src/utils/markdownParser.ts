import { FullResumeData } from '../types';

export function resumeToMarkdown(data: FullResumeData): string {
  const { contact, summary, skills, experience, education, certifications } = data;

  const contactLine = [
    contact.location,
    contact.phone,
    contact.email,
    contact.linkedin,
    contact.portfolio,
  ]
    .filter(Boolean)
    .join(' | ');

  let md = `# ${contact.fullName || 'Your Full Name'}\n`;
  if (contactLine) {
    md += `${contactLine}\n\n`;
  } else {
    md += `City, State | (555) 000-0000 | email@example.com | linkedin.com/in/profile\n\n`;
  }

  md += `## PROFESSIONAL SUMMARY\n`;
  md += `${summary || 'Enter your high-impact professional summary here...'}\n\n`;

  md += `## CORE COMPETENCIES & SKILLS\n`;
  const techSkills = skills.technical.length > 0 ? skills.technical.join(', ') : 'JavaScript, React, Node.js, TypeScript';
  const toolsSkills = skills.tools.length > 0 ? skills.tools.join(', ') : 'Git, Docker, AWS, Figma';
  const softSkills = skills.soft.length > 0 ? skills.soft.join(', ') : 'Agile Development, Team Leadership, Problem Solving';

  md += `* **Technical/Hard Skills:** ${techSkills}\n`;
  md += `* **Tools & Platforms:** ${toolsSkills}\n`;
  md += `* **Methodologies/Soft Skills:** ${softSkills}\n\n`;

  md += `## PROFESSIONAL EXPERIENCE\n`;
  if (experience && experience.length > 0) {
    experience.forEach((exp) => {
      const dates = `${exp.startDate || '2022'} – ${exp.isCurrent ? 'Present' : exp.endDate || '2024'}`;
      md += `### ${exp.jobTitle || 'Job Title'} | ${exp.companyName || 'Company Name'} — ${exp.location || 'Remote'}\n`;
      md += `*${dates}*\n`;
      if (exp.bullets && exp.bullets.length > 0) {
        exp.bullets.forEach((bullet) => {
          if (bullet.trim()) {
            md += `* ${bullet.trim()}\n`;
          }
        });
      } else {
        md += `* Spearheaded key initiatives driving 25% increase in operational efficiency.\n`;
      }
      md += `\n`;
    });
  } else {
    md += `### Senior Software Engineer | Acme Tech — New York, NY\n`;
    md += `*Jan 2022 – Present*\n`;
    md += `* Architected high-throughput microservices handling 2M+ daily active requests with 99.99% uptime.\n\n`;
  }

  md += `## EDUCATION\n`;
  if (education && education.length > 0) {
    education.forEach((edu) => {
      md += `### ${edu.degree || 'B.S. in Computer Science'}\n`;
      md += `${edu.institution || 'University Name'}, ${edu.location || 'City, State'} | *${edu.graduationYear || '2021'}*\n\n`;
    });
  } else {
    md += `### B.S. in Computer Science\n`;
    md += `State University, San Francisco, CA | *2021*\n\n`;
  }

  if (certifications && certifications.length > 0) {
    md += `## CERTIFICATIONS\n`;
    certifications.forEach((cert) => {
      md += `* ${cert.name || 'Certified Professional'} — ${cert.issuer || 'Issuing Body'} (${cert.year || '2023'})\n`;
    });
  }

  return md.trim();
}

export function parseMarkdownToData(markdown: string): Partial<FullResumeData> {
  const result: Partial<FullResumeData> = {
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
    experience: [],
    education: [],
    certifications: [],
  };

  if (!markdown) return result;

  const lines = markdown.split('\n');
  let currentSection = '';

  lines.forEach((line) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('# ')) {
      result.contact!.fullName = trimmed.replace('# ', '').trim();
    } else if (trimmed.startsWith('## ')) {
      currentSection = trimmed.replace('## ', '').toUpperCase();
    } else if (currentSection === 'PROFESSIONAL SUMMARY' && trimmed && !trimmed.startsWith('##')) {
      result.summary = result.summary ? `${result.summary} ${trimmed}` : trimmed;
    }
  });

  return result;
}
