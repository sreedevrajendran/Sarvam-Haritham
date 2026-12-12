export type ReportStatus = 'active' | 'cleaned' | 'spam';
export type RemovalRequestStatus = 'pending' | 'approved' | 'rejected';
export type ReportSeverity = 'low' | 'medium' | 'high' | 'critical';
export type WasteCategory = 'Wet' | 'Dry' | 'Hazardous' | 'Mixed' | 'Construction' | 'E-Waste';
export type LocalBodyType = 'municipality' | 'grama_panchayat' | 'corporation';
export type LanguageCode = 'en' | 'ml';

export interface District {
  id: string;
  name: string;
  name_ml: string;
  slug: string;
  is_live: boolean;
  early_access_requests: number;
}

export interface Taluk {
  id: string;
  district_id: string;
  name: string;
  name_ml: string;
  slug: string;
  is_live: boolean;
  early_access_requests: number;
}

export interface LocalBody {
  id: string;
  taluk_id: string;
  district_id: string;
  name: string;
  name_ml: string;
  type: LocalBodyType;
  slug: string;
  is_live: boolean;
  early_access_requests: number;
  centroid_lat: number | null;
  centroid_lng: number | null;
}

export interface WasteReport {
  id: string;
  tracking_code: string;
  local_body_id: string;
  taluk_id: string;
  district_id: string;
  lat: number;
  lng: number;
  address_text: string | null;
  photo_url: string;
  photo_path: string;
  category: string;
  severity: ReportSeverity;
  description: string | null;
  status: ReportStatus;
  parent_hotspot_id: string | null;
  verified_ist_timestamp: string;
  reporter_session_id: string | null;
  reporter_user_id?: string | null;
  reporter_name?: string | null;
  reporter_email?: string | null;
  created_at: string;
  cleaned_at: string | null;
  local_body?: Pick<LocalBody, 'id' | 'name' | 'name_ml' | 'type' | 'slug'>;
  taluk?: Pick<Taluk, 'id' | 'name' | 'name_ml' | 'slug'>;
  district?: Pick<District, 'id' | 'name' | 'name_ml' | 'slug'>;
}

export interface DailyTopDistrict {
  district_id: string;
  district_name: string;
  district_name_ml: string;
  district_slug: string;
  report_count: number;
  active_count: number;
  is_fallback_yesterday: boolean;
  ist_date: string;
}

export interface TopReportedArea {
  rank: number;
  area_id: string;
  area_name: string;
  area_name_ml: string;
  area_slug: string;
  area_type: string;
  parent_name: string;
  active_count: number;
  cleaned_count: number;
  total_count: number;
}

export interface SegregationResult {
  category: 'Wet' | 'Dry' | 'Hazardous';
  confidence: number;
  item_name: string;
  item_name_ml: string;
  disposal_tip_en: string;
  disposal_tip_ml: string;
  bin_color: 'Green' | 'Blue' | 'Red';
}

export interface LocalBodyAuthority {
  id: string;
  local_body_id: string;
  authority_name: string;
  email: string;
  telegram_chat_id: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  local_body?: Pick<LocalBody, 'id' | 'name' | 'name_ml' | 'type' | 'slug' | 'is_live'>;
}

export interface AuthorityNotification {
  id: string;
  report_id: string;
  authority_id: string | null;
  channel: 'email' | 'telegram';
  status: 'sent' | 'failed' | 'deduplicated';
  provider_message_id: string | null;
  error_message: string | null;
  attempt_count: number;
  created_at: string;
  last_attempt_at: string;
  report?: Pick<WasteReport, 'id' | 'tracking_code' | 'lat' | 'lng' | 'severity' | 'verified_ist_timestamp'>;
  authority?: Pick<LocalBodyAuthority, 'id' | 'authority_name' | 'email'>;
}

export interface ReportRemovalRequest {
  id: string;
  report_id: string | null;
  tracking_code?: string | null;
  reporter_user_id: string | null;
  reporter_name: string | null;
  reporter_email: string | null;
  reason: string;
  status: RemovalRequestStatus;
  admin_feedback?: string | null;
  user_seen?: boolean;
  reviewed_by: string | null;
  reviewed_at: string | null;
  created_at: string;
  report?: Pick<WasteReport, 'id' | 'tracking_code' | 'photo_url' | 'lat' | 'lng' | 'verified_ist_timestamp'> & {
    local_body?: { name: string } | null;
  };
}

export interface AdminMetrics {
  requests_today: number;
  dau_today: number;
  avg_dau_30d: number;
  total_active_reports: number;
  total_cleaned_reports: number;
  ai_api_calls_today: number;
  daily_trend_30d: Array<{
    date: string;
    requests: number;
    dau: number;
    reports: number;
  }>;
  hourly_peak_ist: Array<{
    hour_ist: number;
    label: string;
    requests: number;
  }>;
}

export const LSGD_WHATSAPP_NUMBER = '919446700800';
export const LSGD_WHATSAPP_DISPLAY = '9446 700 800';
