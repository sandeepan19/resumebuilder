import { FullResumeData } from '../types';

export const SAMPLE_RESUMES: Record<string, { label: string; role: string; data: FullResumeData }> = {
  software_engineer: {
    label: 'Senior Software Engineer (Tech)',
    role: 'Senior Full-Stack Engineer',
    data: {
      contact: {
        fullName: 'Alex Morgan',
        location: 'San Francisco, CA',
        phone: '(415) 890-2341',
        email: 'alex.morgan@devstudio.io',
        linkedin: 'linkedin.com/in/alexmorgan-dev',
        portfolio: 'alexmorgan.dev',
        targetRole: 'Staff / Senior Software Engineer',
        experienceLevel: 'Senior',
      },
      summary: 'Results-driven Senior Full-Stack Engineer with 7+ years of experience engineering high-scale distributed systems, web applications, and cloud infrastructures. Specialized in React, TypeScript, Node.js, and GCP cloud architecture. Demonstrated track record of optimizing system throughput by 45% and mentoring engineering teams.',
      skills: {
        technical: ['TypeScript', 'React 19', 'Node.js', 'Express', 'Python', 'GraphQL', 'PostgreSQL', 'Redis'],
        tools: ['Docker', 'Kubernetes', 'Google Cloud Platform (GCP)', 'Git / GitHub Actions', 'Vite', 'Datadog'],
        soft: ['Technical Leadership', 'System Architecture', 'Agile/Scrum', 'Code Review & Mentorship', 'Cross-Functional Collaboration'],
      },
      experience: [
        {
          id: 'exp-1',
          jobTitle: 'Senior Full-Stack Engineer',
          companyName: 'Apex Cloud Solutions',
          location: 'San Francisco, CA (Hybrid)',
          startDate: 'Mar 2022',
          endDate: 'Present',
          isCurrent: true,
          bullets: [
            'Architected micro-frontend architecture using React & TypeScript, reducing platform load times by 38% for over 500,000 monthly active users.',
            'Engineered automated CI/CD deployment pipelines on GCP Kubernetes Engine, decreasing release rollback rates from 6% to less than 0.2%.',
            'Mentored 6 junior/mid-level software engineers through structured pair programming and bi-weekly architecture design reviews.',
          ],
        },
        {
          id: 'exp-2',
          jobTitle: 'Software Engineer',
          companyName: 'DataPulse Technologies',
          location: 'San Jose, CA',
          startDate: 'Jun 2018',
          endDate: 'Feb 2022',
          isCurrent: false,
          bullets: [
            'Developed real-time data streaming pipeline using Node.js and Redis, processing 1.5M+ events/day with under 50ms latency.',
            'Refactored legacy Monolith REST API to GraphQL service layer, accelerating frontend feature iteration cycles by 40%.',
            'Spearheaded web accessibility audit (WCAG 2.1 AA compliance), elevating product accessibility score from 62 to 98.',
          ],
        },
      ],
      education: [
        {
          id: 'edu-1',
          degree: 'B.S. in Computer Science',
          institution: 'University of California, Berkeley',
          location: 'Berkeley, CA',
          graduationYear: '2018',
          honors: 'Cum Laude (GPA 3.82/4.0)',
        },
      ],
      certifications: [
        {
          id: 'cert-1',
          name: 'Google Cloud Certified Professional Cloud Architect',
          issuer: 'Google Cloud',
          year: '2023',
        },
        {
          id: 'cert-2',
          name: 'AWS Certified Solutions Architect – Associate',
          issuer: 'Amazon Web Services',
          year: '2022',
        },
      ],
    },
  },
  product_manager: {
    label: 'Lead Product Manager',
    role: 'Lead Product Manager',
    data: {
      contact: {
        fullName: 'Sarah Chen',
        location: 'New York, NY',
        phone: '(212) 555-0198',
        email: 'sarah.chen@productleader.co',
        linkedin: 'linkedin.com/in/sarahchen-pm',
        portfolio: 'sarahchen.pm',
        targetRole: 'Lead / Principal Product Manager',
        experienceLevel: 'Senior',
      },
      summary: 'Data-informed Lead Product Manager with 8+ years leading cross-functional teams across SaaS and FinTech verticals. Proven expertise in launching 0-to-1 products, driving product-led growth (PLG), and expanding Annual Recurring Revenue (ARR) by $4.2M. Skilled at aligning executive stakeholders and engineering teams behind strategic product roadmaps.',
      skills: {
        technical: ['Product Roadmap Design', 'User Research & Prototyping', 'A/B Testing & Experimentation', 'SQL & Product Analytics', 'PRD Authoring'],
        tools: ['Mixpanel', 'Amplitude', 'Jira / Confluence', 'Figma', 'Postman', 'Tableau'],
        soft: ['Stakeholder Alignment', 'Cross-Functional Leadership', 'Growth Hacking', 'Agile Methodology', 'Customer Interviewing'],
      },
      experience: [
        {
          id: 'exp-pm-1',
          jobTitle: 'Lead Product Manager',
          companyName: 'Finovate Software',
          location: 'New York, NY',
          startDate: 'Jan 2021',
          endDate: 'Present',
          isCurrent: true,
          bullets: [
            'Led cross-functional team of 14 engineers and designers to launch new automated billing module, generating $2.8M ARR in first 9 months.',
            'Optimized user onboarding funnel through rigorous cohort A/B testing, increasing 30-day user retention rate by 24%.',
            'Defined multi-quarter product vision and strategy presented directly to Board of Directors and C-suite leadership.',
          ],
        },
        {
          id: 'exp-pm-2',
          jobTitle: 'Senior Product Manager',
          companyName: 'OmniStream SaaS',
          location: 'Boston, MA',
          startDate: 'Aug 2017',
          endDate: 'Dec 2020',
          isCurrent: false,
          bullets: [
            'Managed core analytics product suite serving 120+ enterprise customers with 99.4% CSAT satisfaction rating.',
            'Reduced customer churn rate from 4.8% to 2.1% by introducing predictive churn alert dashboards and automated user workflows.',
          ],
        },
      ],
      education: [
        {
          id: 'edu-pm-1',
          degree: 'M.B.A. in Technology Management',
          institution: 'NYU Stern School of Business',
          location: 'New York, NY',
          graduationYear: '2017',
        },
        {
          id: 'edu-pm-2',
          degree: 'B.A. in Economics',
          institution: 'Columbia University',
          location: 'New York, NY',
          graduationYear: '2014',
        },
      ],
      certifications: [
        {
          id: 'cert-pm-1',
          name: 'Certified Scrum Product Owner (CSPO)',
          issuer: 'Scrum Alliance',
          year: '2020',
        },
      ],
    },
  },
};

export const SAMPLE_JOB_DESCRIPTIONS: Record<string, { title: string; company: string; jd: string }> = {
  software_engineer_jd: {
    title: 'Senior Software Engineer - Distributed Systems',
    company: 'Stripe / CloudScale',
    jd: `About the Role:
We are looking for a Senior Software Engineer to build and scale our next-generation cloud infra and microservices API layer.

Key Responsibilities:
- Architect, build, and maintain highly available distributed services handling high traffic volume with sub-100ms response times.
- Drive adoption of modern TypeScript, React 19, GraphQL, Node.js microservices, Docker, Kubernetes, and GCP cloud architecture.
- Optimize database query performance across PostgreSQL and Redis caching layers.
- Mentor engineers, enforce clean unit testing / end-to-end testing standards, and establish reliable CI/CD pipelines with GitHub Actions.
- Collaborate with Product Managers and UX designers to build WCAG compliant web interfaces.

Required Qualifications:
- 5+ years of software engineering experience in full-stack web application development.
- Deep expertise in TypeScript, React, Node.js, Express, REST APIs, and GraphQL.
- Strong hands-on experience with Docker, Kubernetes, CI/CD, and GCP or AWS.
- Demonstrated experience in system architecture, micro-frontends, observability (Datadog), and database optimization (PostgreSQL).
- Excellent communication skills and track record of technical leadership.`,
  },
};
