export interface ProfileInfo {
  wordmark: string
  name: string
  title: string
  location: string
  availability: string
  email: string
  phone: string
  website: string
  linkedin: string
  gitlab: string
  github: string
  cvUrl: string
  headline: string
  subheadline: string
}

export interface ExperienceItem {
  id: string
  company: string
  role: string
  period: string
  location: string
  employmentType: string
  current?: boolean
  contextProject?: string
  summary: string
  highlights: string[]
  technologies: string[]
}

export interface ProjectLink {
  label: string
  url: string
  kind: 'gitlab' | 'github' | 'live'
}

export interface ProjectItem {
  slug: string
  title: string
  subtitle: string
  category: string
  year: string
  role: string
  statusBadge: string
  statusTone: 'active' | 'prototype' | 'archived'
  featured?: boolean
  summary: string
  detailedOverview: string
  architectureNotes: string[]
  implementedFeatures: string[]
  technologies: string[]
  screenshot?: string
  screenshotAlt?: string
  hasArchitectureDiagram?: boolean
  links: ProjectLink[]
  caveatNote?: string
}

export interface SkillGroup {
  id: string
  category: string
  summary: string
  items: string[]
}

export interface EducationItem {
  id: string
  degree: string
  institution: string
  affiliation?: string
  location: string
  period: string
  statusNote: string
  pendingResult?: boolean
}

export interface GitLabUser {
  username: string
  name: string
  web_url: string
  avatar_url: string | null
}

export interface GitLabProject {
  id: number
  name: string
  path_with_namespace: string
  description: string | null
  web_url: string
  default_branch: string | null
  visibility: string
  topics: string[]
  last_activity_at: string | null
  created_at: string | null
}

export interface GitLabProfileResponse {
  source: 'live' | 'cache' | 'fallback'
  fetched_at: string | null
  user: GitLabUser
  projects: GitLabProject[]
  note: string | null
}

export interface ContactStatusResponse {
  configured: boolean
  recipient_email: string
  rate_limit_max_requests: number
  rate_limit_window_seconds: number
}

export interface ContactPayload {
  name: string
  email: string
  subject: string
  message: string
  website: string
}

export interface ContactResponse {
  status: 'sent'
  message: string
}
