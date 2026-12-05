import type {
  DistrictCourtInterchangeResponse,
  TargetInterchangeLine,
} from '@shared/types';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

/**
 * Fetches verified District Court interchange instructions for the selected target line.
 */
export async function fetchDistrictCourtInterchange(
  targetLine?: TargetInterchangeLine,
  signal?: AbortSignal
): Promise<DistrictCourtInterchangeResponse> {
  const query = targetLine ? `?line=${encodeURIComponent(targetLine)}` : '';
  const response = await fetch(
    `${API_BASE_URL}/api/interchange/district-court${query}`,
    {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal,
    }
  );

  if (!response.ok) {
    throw new Error(
      `Unable to load District Court interchange guide (HTTP ${response.status}).`
    );
  }

  const payload = (await response.json()) as DistrictCourtInterchangeResponse;

  if (!Array.isArray(payload.steps)) {
    throw new Error('Invalid interchange dataset format received from server.');
  }

  return payload;
}
