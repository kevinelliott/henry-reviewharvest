import { createServiceClient } from '@/lib/supabase'
import ReviewFlow from './ReviewFlow'
import { notFound } from 'next/navigation'

export default async function ReviewPage({ params }: { params: Promise<{ campaignId: string }> }) {
  const { campaignId } = await params
  const supabase = createServiceClient()
  
  // Get campaign + business info
  const { data: campaign } = await supabase
    .from('campaigns')
    .select('*, businesses(name, google_review_url, yelp_review_url)')
    .eq('id', campaignId)
    .single()

  if (!campaign) notFound()

  // Mark as opened if it was just sent
  if (campaign.status === 'sent') {
    await supabase
      .from('campaigns')
      .update({ status: 'opened', opened_at: new Date().toISOString() })
      .eq('id', campaignId)
  }

  const business = campaign.businesses as any

  return (
    <div className="min-h-screen bg-[#0a0f1e] flex items-center justify-center px-4 py-12">
      <ReviewFlow
        campaignId={campaignId}
        businessName={business.name}
        googleUrl={business.google_review_url}
        yelpUrl={business.yelp_review_url}
      />
    </div>
  )
}
