export interface Analytics {
  id: string;
  link_id: string;
  clicked_at: Date;
  user_agent: string | null;
  referer: string | null;
  ip_address: string | null;
  country: string | null;
  city: string | null;
}

export interface CreateAnalyticsInput {
  link_id: string;
  user_agent?: string;
  referer?: string;
  ip_address?: string;
  country?: string;
  city?: string;
}

export interface AnalyticsSummary {
  total_clicks: number;
  unique_ips: number;
  top_referers: Array<{ referer: string; count: number }>;
  top_countries: Array<{ country: string; count: number }>;
  clicks_by_date: Array<{ date: string; count: number }>;
}
