import { ResumeData, ATSScore, AIAnalysis, JobMatch, AnalysisHistory, User } from './types'

// Mock User Data
export const mockUser: User = {
  id: '1',
  name: 'Alex Johnson',
  email: 'alex@example.com',
  avatar: '/avatars/alex.jpg',
  plan: 'pro',
  analysesUsed: 12,
  analysesLimit: 50,
}

// Mock Resume Data
export const mockResumeData: ResumeData = {
  id: '1',
  fileName: 'alex_johnson_resume.pdf',
  uploadedAt: new Date('2024-01-15'),
  name: 'Alex Johnson',
  email: 'alex.johnson@email.com',
  phone: '+1 (555) 123-4567',
  skills: [
    'JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js',
    'Python', 'SQL', 'MongoDB', 'AWS', 'Docker',
    'Git', 'CI/CD', 'Agile', 'REST APIs', 'GraphQL'
  ],
  education: [
    {
      institution: 'Stanford University',
      degree: 'Master of Science',
      field: 'Computer Science',
      startDate: '2018',
      endDate: '2020',
      gpa: '3.9'
    },
    {
      institution: 'UC Berkeley',
      degree: 'Bachelor of Science',
      field: 'Computer Science',
      startDate: '2014',
      endDate: '2018',
      gpa: '3.7'
    }
  ],
  experience: [
    {
      company: 'Tech Giant Inc.',
      position: 'Senior Software Engineer',
      location: 'San Francisco, CA',
      startDate: 'Jan 2022',
      endDate: 'Present',
      description: [
        'Led development of microservices architecture serving 10M+ users',
        'Mentored team of 5 junior developers',
        'Reduced API response time by 40% through optimization'
      ],
      highlights: ['Team Lead', 'System Design', 'Performance Optimization']
    },
    {
      company: 'StartupXYZ',
      position: 'Full Stack Developer',
      location: 'Remote',
      startDate: 'Jun 2020',
      endDate: 'Dec 2021',
      description: [
        'Built customer-facing dashboard from scratch using React and Node.js',
        'Implemented real-time features using WebSockets',
        'Integrated third-party APIs for payment processing'
      ],
      highlights: ['Full Stack', 'Real-time Systems', 'API Integration']
    }
  ],
  projects: [
    {
      name: 'AI Code Review Tool',
      description: 'Built an AI-powered code review assistant that analyzes pull requests',
      technologies: ['Python', 'OpenAI API', 'GitHub Actions'],
      link: 'https://github.com/alexj/ai-code-review'
    },
    {
      name: 'Real-time Analytics Dashboard',
      description: 'Created a real-time analytics dashboard for e-commerce platforms',
      technologies: ['React', 'D3.js', 'WebSocket', 'Redis'],
      link: 'https://github.com/alexj/analytics-dashboard'
    }
  ],
  summary: 'Experienced software engineer with 5+ years of experience building scalable web applications.'
}

// Mock ATS Score
export const mockATSScore: ATSScore = {
  overall: 78,
  breakdown: {
    formatting: 85,
    keywords: 72,
    skills: 88,
    experience: 75,
    readability: 70
  },
  suggestions: [
    'Add more industry-specific keywords',
    'Include measurable achievements in bullet points',
    'Consider adding a professional summary section',
    'Use consistent date formatting throughout',
    'Add relevant certifications if available'
  ]
}

// Mock AI Analysis
export const mockAIAnalysis: AIAnalysis = {
  summary: 'Strong technical background with solid experience in modern web technologies. The resume demonstrates leadership capabilities and a track record of delivering impactful projects. However, there are opportunities to better highlight quantifiable achievements and align skills with target roles.',
  strengths: [
    'Strong educational background from top universities',
    'Diverse technical skill set covering full-stack development',
    'Clear progression in career showing growth',
    'Experience with modern technologies and best practices',
    'Demonstrated leadership through mentoring'
  ],
  weaknesses: [
    'Limited quantifiable metrics in achievement descriptions',
    'Professional summary could be more compelling',
    'Missing soft skills that employers value',
    'Could benefit from more industry certifications'
  ],
  missingSkills: [
    'Kubernetes',
    'Terraform',
    'Machine Learning',
    'System Design Documentation',
    'Technical Writing'
  ],
  improvements: [
    'Add specific metrics to each achievement (e.g., "increased revenue by X%")',
    'Include a compelling professional summary at the top',
    'Add relevant certifications like AWS Solutions Architect',
    'Include soft skills such as communication and problem-solving',
    'Consider adding a section for publications or speaking engagements'
  ],
  recommendedRoles: [
    'Senior Software Engineer',
    'Tech Lead',
    'Full Stack Developer',
    'Platform Engineer',
    'Engineering Manager'
  ]
}

// Mock Job Match
export const mockJobMatch: JobMatch = {
  matchPercentage: 72,
  missingKeywords: [
    'Kubernetes',
    'Terraform',
    'Machine Learning',
    'Data Pipeline',
    'Technical Leadership'
  ],
  matchedKeywords: [
    'JavaScript',
    'TypeScript',
    'React',
    'Node.js',
    'AWS',
    'Microservices',
    'REST APIs',
    'Agile'
  ],
  recommendations: [
    'Add experience with container orchestration (Kubernetes)',
    'Highlight any ML/AI projects you have worked on',
    'Emphasize technical leadership experience',
    'Include experience with infrastructure as code',
    'Add data engineering experience if applicable'
  ]
}

// Mock Analysis History
export const mockAnalysisHistory: AnalysisHistory[] = [
  {
    id: '1',
    fileName: 'alex_johnson_resume_v3.pdf',
    uploadedAt: new Date('2024-01-15'),
    atsScore: 78,
    jobTitle: 'Senior Software Engineer'
  },
  {
    id: '2',
    fileName: 'alex_johnson_resume_v2.pdf',
    uploadedAt: new Date('2024-01-10'),
    atsScore: 65,
    jobTitle: 'Tech Lead'
  },
  {
    id: '3',
    fileName: 'alex_johnson_resume_v1.pdf',
    uploadedAt: new Date('2024-01-05'),
    atsScore: 52
  },
  {
    id: '4',
    fileName: 'marketing_resume.pdf',
    uploadedAt: new Date('2023-12-20'),
    atsScore: 45,
    jobTitle: 'Product Manager'
  }
]

// Feature data for landing page
export const features = [
  {
    title: 'AI-Powered Analysis',
    description: 'Our advanced AI analyzes your resume against industry standards and provides actionable insights.',
    icon: 'Brain'
  },
  {
    title: 'ATS Optimization',
    description: 'Get a detailed ATS compatibility score and learn how to optimize your resume for applicant tracking systems.',
    icon: 'Target'
  },
  {
    title: 'Job Match Analysis',
    description: 'Compare your resume against specific job descriptions to identify gaps and opportunities.',
    icon: 'Briefcase'
  },
  {
    title: 'Skills Visualization',
    description: 'See your skills mapped and visualized with insights on market demand and relevance.',
    icon: 'BarChart3'
  },
  {
    title: 'Instant Feedback',
    description: 'Get real-time suggestions to improve your resume with our AI-powered recommendations.',
    icon: 'Zap'
  },
  {
    title: 'Export & Share',
    description: 'Download your analysis report as a PDF or share it with career coaches and mentors.',
    icon: 'Download'
  }
]

// Testimonials data
export const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Software Engineer at Google',
    content: 'ResumeIQ helped me identify critical gaps in my resume. After implementing the suggestions, I got 3x more interview callbacks!',
    avatar: 'SC'
  },
  {
    name: 'Marcus Williams',
    role: 'Product Manager at Meta',
    content: 'The ATS optimization feature is incredible. I finally understood why my applications were getting filtered out.',
    avatar: 'MW'
  },
  {
    name: 'Emily Rodriguez',
    role: 'Data Scientist at Netflix',
    content: 'The job match analysis helped me tailor my resume perfectly for each application. Landed my dream job in 2 weeks!',
    avatar: 'ER'
  }
]

// Pricing data
export const pricingPlans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Perfect for getting started',
    features: [
      '3 resume analyses per month',
      'Basic ATS score',
      'Skills extraction',
      'General improvement tips'
    ],
    cta: 'Get Started',
    popular: false
  },
  {
    name: 'Pro',
    price: '$19',
    period: 'per month',
    description: 'For serious job seekers',
    features: [
      '50 resume analyses per month',
      'Advanced ATS optimization',
      'Job match analysis',
      'AI-powered rewriting',
      'Export to PDF',
      'Priority support'
    ],
    cta: 'Start Free Trial',
    popular: true
  },
  {
    name: 'Enterprise',
    price: '$99',
    period: 'per month',
    description: 'For teams and recruiters',
    features: [
      'Unlimited analyses',
      'Team collaboration',
      'Custom branding',
      'API access',
      'Dedicated support',
      'Analytics dashboard'
    ],
    cta: 'Contact Sales',
    popular: false
  }
]
