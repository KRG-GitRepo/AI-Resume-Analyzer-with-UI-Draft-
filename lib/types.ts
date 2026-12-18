// Resume Analysis Types
export interface ResumeData {
  id: string
  fileName: string
  uploadedAt: Date
  name: string
  email: string
  phone: string
  skills: string[]
  education: Education[]
  experience: Experience[]
  projects: Project[]
  summary: string
}

export interface Education {
  institution: string
  degree: string
  field: string
  startDate: string
  endDate: string
  gpa?: string
}

export interface Experience {
  company: string
  position: string
  location: string
  startDate: string
  endDate: string
  description: string[]
  highlights: string[]
}

export interface Project {
  name: string
  description: string
  technologies: string[]
  link?: string
}

// ATS Score Types
export interface ATSScore {
  overall: number
  breakdown: ATSBreakdown
  suggestions: string[]
}

export interface ATSBreakdown {
  formatting: number
  keywords: number
  skills: number
  experience: number
  readability: number
}

// AI Analysis Types
export interface AIAnalysis {
  summary: string
  strengths: string[]
  weaknesses: string[]
  missingSkills: string[]
  improvements: string[]
  recommendedRoles: string[]
}

// Job Match Types
export interface JobMatch {
  matchPercentage: number
  missingKeywords: string[]
  matchedKeywords: string[]
  recommendations: string[]
}

// Analysis History Types
export interface AnalysisHistory {
  id: string
  fileName: string
  uploadedAt: Date
  atsScore: number
  jobTitle?: string
}

// User Types
export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  plan: 'free' | 'pro' | 'enterprise'
  analysesUsed: number
  analysesLimit: number
}
