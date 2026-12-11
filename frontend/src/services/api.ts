import type {
  ContactPayload,
  ContactResponse,
  ContactStatusResponse,
  GitLabProfileResponse,
} from '@/types/portfolio'

const API_BASE = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/+$/, '')

export class ApiError extends Error {
  status: number
  code?: string
  retryAfter?: number
  recipientEmail?: string

  constructor(
    message: string,
    status: number,
    options?: { code?: string; retryAfter?: number; recipientEmail?: string },
  ) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = options?.code
    this.retryAfter = options?.retryAfter
    this.recipientEmail = options?.recipientEmail
  }
}

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  })

  let body: unknown = null
  try {
    body = await response.json()
  } catch {
    body = null
  }

  if (!response.ok) {
    const detail = (body as { detail?: unknown } | null)?.detail
    if (detail && typeof detail === 'object') {
      const typed = detail as {
        code?: string
        message?: string
        retry_after?: number
        recipient_email?: string
      }
      throw new ApiError(
        typed.message || `Request failed (${response.status})`,
        response.status,
        {
          code: typed.code,
          retryAfter: typed.retry_after,
          recipientEmail: typed.recipient_email,
        },
      )
    }

    throw new ApiError(
      typeof detail === 'string' ? detail : `Request failed (${response.status})`,
      response.status,
    )
  }

  return body as T
}

export function fetchGitLabProfile(): Promise<GitLabProfileResponse> {
  return requestJson<GitLabProfileResponse>('/api/gitlab/profile')
}

export function fetchContactStatus(): Promise<ContactStatusResponse> {
  return requestJson<ContactStatusResponse>('/api/contact/status')
}

export function submitContactForm(payload: ContactPayload): Promise<ContactResponse> {
  return requestJson<ContactResponse>('/api/contact', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}
