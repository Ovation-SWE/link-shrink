export interface Link {
  id: string;
  short_code: string;
  original_url: string;
  user_id: string | null;
  clicks: number;
  is_active: boolean;
  expires_at: Date | null;
  created_at: Date;
  updated_at: Date;
}

export interface CreateLinkInput {
  short_code: string;
  original_url: string;
  user_id?: string;
  expires_at?: Date;
}

export interface UpdateLinkInput {
  original_url?: string;
  is_active?: boolean;
  expires_at?: Date;
}
