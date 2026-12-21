import { QueryClient, QueryFunction } from "@tanstack/react-query";
import { Capacitor } from '@capacitor/core';
import { getIdToken } from './firebase';
import { fetchChatStream } from './chat-stream';

// Production server URL for native apps
const PRODUCTION_URL = 'https://vagabondbible.com';

// Evaluate platform at call time, not module initialization time
export function getApiUrl(url: string): string {
  if (url.startsWith('/')) {
    // Check native platform at runtime when Capacitor is ready
    const isNative = Capacitor.isNativePlatform();
    const baseUrl = isNative ? PRODUCTION_URL : '';
    return `${baseUrl}${url}`;
  }
  return url;
}

// Get Firebase ID token for Authorization header
// Uses the centralized getIdToken() which handles both web and native platforms
async function getAuthHeaders(): Promise<HeadersInit> {
  const headers: HeadersInit = {};
  
  try {
    const token = await getIdToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  } catch (error) {
    // Silent fail - some routes don't need auth
  }
  
  return headers;
}

// Helper for direct fetch calls that need the correct API URL
export async function apiFetch(url: string, options?: RequestInit): Promise<Response> {
  const fullUrl = getApiUrl(url);
  const authHeaders = await getAuthHeaders();
  
  const defaultOptions: RequestInit = {
    credentials: "include",
  };
  
  // Merge auth headers with any existing headers
  const mergedOptions = {
    ...defaultOptions,
    ...options,
    headers: {
      ...authHeaders,
      ...(options?.headers || {}),
    },
  };
  
  return fetch(fullUrl, mergedOptions);
}

export async function chatStreamRequest(url: string, body: object, signal?: AbortSignal): Promise<Response> {
  return fetchChatStream(getApiUrl(url), {
    method: "POST",
    signal,
    credentials: "include",
    headers: { ...await getAuthHeaders(), "Content-Type": "application/json", Accept: "text/event-stream" },
    body: JSON.stringify(body),
  });
}

async function throwIfResNotOk(res: Response) {
  if (!res.ok) {
    const text = (await res.text()) || res.statusText;
    throw new Error(`${res.status}: ${text}`);
  }
}

export async function apiRequest(
  method: string,
  url: string,
  data?: unknown | undefined,
): Promise<Response> {
  const authHeaders = await getAuthHeaders();
  const res = await fetch(getApiUrl(url), {
    method,
    headers: {
      ...authHeaders,
      ...(data ? { "Content-Type": "application/json" } : {}),
    },
    body: data ? JSON.stringify(data) : undefined,
    credentials: "include",
  });

  await throwIfResNotOk(res);
  return res;
}

type UnauthorizedBehavior = "returnNull" | "throw";
export const getQueryFn: <T>(options: {
  on401: UnauthorizedBehavior;
}) => QueryFunction<T> =
  ({ on401: unauthorizedBehavior }) =>
  async ({ queryKey }) => {
    const url = queryKey.join("/") as string;
    const authHeaders = await getAuthHeaders();
    const res = await fetch(getApiUrl(url), {
      credentials: "include",
      headers: authHeaders,
    });

    if (unauthorizedBehavior === "returnNull" && res.status === 401) {
      return null;
    }

    await throwIfResNotOk(res);
    return await res.json();
  };

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: getQueryFn({ on401: "throw" }),
      refetchInterval: false,
      refetchOnWindowFocus: false,
      staleTime: Infinity,
      retry: false,
    },
    mutations: {
      retry: false,
    },
  },
});
