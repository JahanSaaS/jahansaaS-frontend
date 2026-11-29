export type UserRole = 'USER' | 'ADMIN' | 'SUPER_ADMIN';
export type VerticalType = 'PHARMACY' | 'SCHOOL' | 'CLINIC' | 'RETAIL' | 'ENTERPRISE';
export type PlanTier = 'STARTER' | 'PRO' | 'ENTERPRISE';
export type BillingCycle = 'MONTHLY' | 'ANNUAL';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  vertical: VerticalType;
  companyName: string;
  phone?: string | null;
  status: string;
  lastLoginAt?: string | null;
  createdAt?: string;
}

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');

function readCookie(name: string): string | null {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = document.cookie.match(new RegExp(`(?:^|; )${escaped}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

let inMemoryCsrf: string | null = null;

export function setCsrfMemoryToken(token: string | null): void {
  inMemoryCsrf = token;
}

export async function ensureCsrfToken(): Promise<string> {
  const cookieVal = readCookie('jahansaas_csrf');
  if (cookieVal) {
    inMemoryCsrf = cookieVal;
    return cookieVal;
  }
  if (inMemoryCsrf) return inMemoryCsrf;

  const res = await fetch(`${API_BASE}/api/auth/csrf`, {
    method: 'GET',
    credentials: 'include',
  });
  if (!res.ok) return '';
  const data = (await res.json()) as { csrfToken?: string };
  if (data.csrfToken) {
    inMemoryCsrf = data.csrfToken;
    return data.csrfToken;
  }
  return '';
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
  retryOnAuth = true
): Promise<T> {
  const method = (options.method || 'GET').toUpperCase();
  const isMutating = !['GET', 'HEAD', 'OPTIONS'].includes(method);
  const headers = new Headers(options.headers);

  if (!headers.has('Content-Type') && options.body) {
    headers.set('Content-Type', 'application/json');
  }

  if (isMutating) {
    const csrf = await ensureCsrfToken();
    if (csrf) {
      headers.set('X-CSRF-Token', csrf);
    }
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    method,
    headers,
    credentials: 'include',
  });

  if (
    res.status === 401 &&
    retryOnAuth &&
    !path.startsWith('/api/auth/login') &&
    !path.startsWith('/api/auth/register') &&
    !path.startsWith('/api/auth/refresh')
  ) {
    const csrf = await ensureCsrfToken();
    const refreshRes = await fetch(`${API_BASE}/api/auth/refresh`, {
      method: 'POST',
      credentials: 'include',
      headers: csrf ? { 'X-CSRF-Token': csrf } : undefined,
    });
    if (refreshRes.ok) {
      const refreshData = (await refreshRes.json()) as { csrfToken?: string };
      if (refreshData.csrfToken) setCsrfMemoryToken(refreshData.csrfToken);
      return apiRequest<T>(path, options, false);
    }
  }

  const payload = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg =
      (payload as { error?: string }).error || `Request failed with status ${res.status}`;
    throw new ApiError(msg, res.status);
  }

  return payload as T;
}
