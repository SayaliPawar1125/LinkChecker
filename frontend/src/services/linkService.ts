
const API_BASE_URL = 'http://localhost:8000/api/links';

export interface LinkResult {
  url: string;
  final_url: string | null;
  status_code: number | null;
  status: 'working' | 'broken' | 'restricted' | 'error' | 'invalid' | 'duplicate';
  message: string;
  response_time_ms: number | null;
}

export interface LinkCheckSummary {
  total: number;
  working: number;
  broken: number;
  restricted: number;
  errors: number;
  invalid: number;
  duplicates: number;
}

export interface LinkCheckResponse {
  results: LinkResult[];
  summary: LinkCheckSummary;
}

export async function checkLinks(urls: string[]): Promise<LinkCheckResponse> {
  const response = await fetch(`${API_BASE_URL}/check`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ urls }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(
      errorData?.detail || `Request failed with status ${response.status}`
    );
  }

  return response.json();
}
