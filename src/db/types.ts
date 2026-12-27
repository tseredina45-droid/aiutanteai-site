export interface Lead {
  id: string;
  created_at: string;
  name: string;
  phone: string;
  email?: string | null;
  message?: string | null;
  source_url?: string | null;
  status: 'new' | 'in_progress' | 'completed' | 'spam';
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
  ip_address?: string | null;
  user_agent?: string | null;
}

export type CreateLeadInput = {
  name: string;
  phone: string;
  email?: string | null;
  message?: string | null;
  source_url?: string | null;
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
  ip_address?: string | null;
  user_agent?: string | null;
};

export interface CatalogItem {
  id: string;
  created_at: string;
  updated_at: string;
  slug: string;
  title: string;
  description: string | null;
  content: string | null;
  price: number | null;
  images: string[];
  is_published: boolean;
  order_index: number;
}

export interface NewsletterSubscriber {
  id: string;
  created_at: string;
  email: string;
  is_active: boolean;
}
