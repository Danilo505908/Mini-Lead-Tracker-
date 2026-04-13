import {
  type ApiErrorShape,
  type Comment,
  type CreateCommentInput,
  type CreateLeadInput,
  type Lead,
  type LeadListQuery,
  type LeadListResponse,
  type UpdateLeadInput
} from '@/lib/types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export class ApiHttpError extends Error {
  status: number;
  details?: ApiErrorShape | string;

  constructor(status: number, message: string, details?: ApiErrorShape | string) {
    super(message);
    this.name = 'ApiHttpError';
    this.status = status;
    this.details = details;
  }
}

function toSearchParams(query?: Record<string, string | number | undefined>) {
  const params = new URLSearchParams();

  if (!query) {
    return params;
  }

  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === '') {
      continue;
    }
    params.set(key, String(value));
  }

  return params;
}

function extractApiMessage(details: ApiErrorShape | string | undefined, fallback: string) {
  if (!details) {
    return fallback;
  }

  if (typeof details === 'string') {
    return details;
  }

  if (Array.isArray(details.message)) {
    return details.message.join(', ');
  }

  if (typeof details.message === 'string') {
    return details.message;
  }

  if (typeof details.error === 'string') {
    return details.error;
  }

  return fallback;
}

async function parseErrorBody(res: Response): Promise<ApiErrorShape | string | undefined> {
  const contentType = res.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    try {
      return (await res.json()) as ApiErrorShape;
    } catch {
      return undefined;
    }
  }

  try {
    const text = await res.text();
    return text || undefined;
  } catch {
    return undefined;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {})
    },
    cache: 'no-store'
  });

  if (!response.ok) {
    const details = await parseErrorBody(response);
    throw new ApiHttpError(response.status, extractApiMessage(details, 'Request failed'), details);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const text = await response.text();
  if (!text) {
    return undefined as T;
  }

  return JSON.parse(text) as T;
}

export function getLeads(query: LeadListQuery): Promise<LeadListResponse> {
  const params = toSearchParams({
    page: query.page,
    limit: query.limit,
    q: query.q,
    status: query.status,
    sort: query.sort,
    order: query.order
  });

  return request<LeadListResponse>(`/api/leads?${params.toString()}`);
}

export function createLead(payload: CreateLeadInput): Promise<Lead> {
  return request<Lead>('/api/leads', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function getLead(id: string): Promise<Lead> {
  return request<Lead>(`/api/leads/${id}`);
}

export function updateLead(id: string, payload: UpdateLeadInput): Promise<Lead> {
  return request<Lead>(`/api/leads/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload)
  });
}

export function deleteLead(id: string): Promise<{ success: boolean }> {
  return request<{ success: boolean }>(`/api/leads/${id}`, {
    method: 'DELETE'
  });
}

export function getComments(leadId: string): Promise<Comment[]> {
  return request<Comment[]>(`/api/leads/${leadId}/comments`);
}

export function createComment(leadId: string, payload: CreateCommentInput): Promise<Comment> {
  return request<Comment>(`/api/leads/${leadId}/comments`, {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function formatApiError(error: unknown) {
  if (error instanceof ApiHttpError) {
    return {
      status: error.status,
      message: extractApiMessage(error.details, error.message)
    };
  }

  if (error instanceof Error) {
    return {
      status: 0,
      message: error.message
    };
  }

  return {
    status: 0,
    message: 'Unknown error'
  };
}
