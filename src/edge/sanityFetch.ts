const PROJECT_ID = '4earmfty';
const DATASET = 'production';
const API_VERSION = '2024-01-01';
const TIMEOUT_MS = 2000;

export const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/**
 * Runs a GROQ query against the public Sanity CDN. Resolves to `unknown`
 * (callers must validate) or `null` on any network, timeout or API failure.
 */
export const fetchGroq = async (query: string, params: Record<string, string> = {}): Promise<unknown> => {
  const search = new URLSearchParams({ query });
  for (const [key, value] of Object.entries(params)) {
    search.set(`$${key}`, JSON.stringify(value));
  }
  try {
    const res = await fetch(
      `https://${PROJECT_ID}.apicdn.sanity.io/v${API_VERSION}/data/query/${DATASET}?${search.toString()}`,
      { signal: AbortSignal.timeout(TIMEOUT_MS) },
    );
    if (!res.ok) return null;
    const body: unknown = await res.json();
    return isRecord(body) && 'result' in body ? body.result : null;
  } catch {
    return null;
  }
};
