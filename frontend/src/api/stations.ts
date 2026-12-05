import type { StationsDatasetResponse } from '@shared/types';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

/**
 * Fetches verified Pink Line station statuses and dataset verification metadata.
 */
export async function fetchStations(
  signal?: AbortSignal
): Promise<StationsDatasetResponse> {
  const response = await fetch(`${API_BASE_URL}/api/stations`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Unable to load station status (HTTP ${response.status}).`);
  }

  const payload = (await response.json()) as StationsDatasetResponse;

  if (!Array.isArray(payload.stations)) {
    throw new Error('Invalid station dataset format received from server.');
  }

  return payload;
}
