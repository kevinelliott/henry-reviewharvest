export type BusinessType = 'restaurant' | 'salon' | 'contractor' | 'retail' | 'medical' | 'other'
export type CampaignStatus = 'sent' | 'opened' | 'positive' | 'negative' | 'reviewed'

export interface Business {
  id: string
  user_id: string
  name: string
  type: BusinessType
  google_review_url: string | null
  yelp_review_url: string | null
  created_at: string
}

export interface Campaign {
  id: string
  business_id: string
  customer_name: string
  customer_email: string | null
  status: CampaignStatus
  sent_at: string
  opened_at: string | null
  responded_at: string | null
}

export interface Feedback {
  id: string
  campaign_id: string
  business_id: string
  rating: number | null
  comment: string | null
  created_at: string
}
