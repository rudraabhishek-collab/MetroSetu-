export type MetroLine = 'pink' | 'purple' | 'aqua';

export type OperationalStatus = 'operational' | 'delayed' | 'closed' | 'maintenance';

export type PinkLineStationStatus = 'operational' | 'skipped' | 'unverified';

export type SupportedLanguage = 'en' | 'mr' | 'hi';

export interface Station {
  id: string;
  name: string;
  marathiName?: string;
  line: MetroLine;
  status: OperationalStatus;
  isInterchange: boolean;
  facilities: string[];
  lastUpdated: string;
}

export interface PinkLineStationNames {
  en: string;
  mr: string;
  hi: string;
}

export interface PinkLineStation {
  id: string;
  code: string;
  sequence: number;
  names: PinkLineStationNames;
  status: PinkLineStationStatus;
  isInterchange: boolean;
  interchangeLines: MetroLine[];
  verifiedAlternativeNotes: string | null;
  lastVerifiedAt: string;
  source: string;
}

export interface StationsDatasetResponse {
  line: 'pink';
  lineName: string;
  corridor: string;
  isLiveTelemetry: false;
  disclaimer: string;
  lastVerifiedAt: string;
  source: string;
  count: number;
  totalStations: number;
  stations: PinkLineStation[];
}

export interface InterchangeStep {
  order: number;
  instruction: string;
  landmark?: string;
  accessibilityNote?: string;
}

export interface InterchangeGuide {
  id: string;
  stationId: string;
  stationName: string;
  fromLine: MetroLine;
  toLine: MetroLine;
  estimatedWalkMinutes: number;
  steps: InterchangeStep[];
}

export interface ShuttleRoute {
  id: string;
  routeNumber: string;
  name: string;
  originStationId: string;
  destinations: string[];
  frequencyMinutes?: number;
  firstBusTime?: string;
  lastBusTime?: string;
  fareInr?: number;
  status: OperationalStatus;
}

export interface FareRequest {
  origin: string;
  destination: string;
  distanceKm: number;
  isNightTariff?: boolean;
  waitingMinutes?: number;
}

export interface FareBreakdown {
  baseFareInr: number;
  distanceChargeInr: number;
  nightSurchargeInr: number;
  waitingChargeInr: number;
  totalFareInr: number;
  currency: 'INR';
  tariffSource: string;
}

export type CommuterIntent =
  | 'station_status'
  | 'interchange'
  | 'shuttle'
  | 'fare_check'
  | 'complaint'
  | 'general';

export interface GeminiIntentResponse {
  intent: CommuterIntent;
  language: SupportedLanguage;
  reply: string;
  actionCard?: {
    type: CommuterIntent;
    title: string;
    payload?: Record<string, unknown>;
  };
  confidence?: number;
}

export type ComplaintCategory =
  | 'auto_fare'
  | 'station_facility'
  | 'shuttle_service'
  | 'safety'
  | 'other';

export interface ComplaintDraft {
  id?: string;
  category: ComplaintCategory;
  authority: string;
  subject: string;
  body: string;
  language: SupportedLanguage;
  incidentLocation?: string;
  incidentTimestamp?: string;
}
