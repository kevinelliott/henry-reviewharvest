import { createClient } from '@/lib/supabase-server'
import { revalidatePath } from 'next/cache'
import Link from 'next/link'

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

const statusColors: Record<string, string> = {
  sent: 'bg-slate-700 text-slate-300',
  opened: 'bg-blue-500/20 text-blue-400',
  positive: 'bg-green-500/20 text-green-400',
  negative: 'bg-red-500/20 text-red-400',
  reviewed: 'bg-purple-500/20 text-purple-400',
}

export default async function CampaignsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const { data: business } = await supabase.from('businesses').select('*').eq('user_id', user!.id).single()
  const { data: campaigns } = await supabase
    .from('campaigns')
    .select('*')
    .eq('business_id', business!.id)
    .order('sent_at', { ascending: false })

  const all = campaigns || []
  const noResponse = all.filter(c => c.status === 'sent' || (c.status === 'opened' && !c.responded_at))

  async function createCampaign(formData: FormData) {
    'use server'
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    const { data: biz } = await supabase.from('businesses').select('id').eq('user_id', user!.id).single()
    await supabase.from('campaigns').insert({
      business_id: biz!.id,
      customer_name: formData.get('customer_name') as string,
      customer_email: (formData.get('customer_email') as string) || null,
    })
    revalidatePath('/dashboard/campaigns')
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Campaigns</h1>
      <p className="text-slate-400 text-sm mb-8">Send review requests to customers</p>

      {/* Create Campaign */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">
        <h2 className="font-semibold mb-4">New Review Request</h2>
        <form action={createCampaign} className="flex flex-col sm:flex-row gap-3">
          <input
            name="customer_name"
            placeholder="Customer name *"
            required
            className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-green-500 text-sm"
          />
          <input
            name="customer_email"
            type="email"
            placeholder="Email (optional)"
            className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-green-500 text-sm"
          />
          <button
            type="submit"
            className="bg-green-500 hover:bg-green-400 text-black font-semibold px-6 py-2.5 rounded-xl transition-colors text-sm whitespace-nowrap"
          >
            Create & Get Link
          </button>
        </form>
      </div>

      {/* Response Gap */}
      {noResponse.length > 0 && (
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-2xl p-4 mb-6">
          <h3 className="text-yellow-400 font-semibold text-sm mb-2">⚠️ Response Gap — {noResponse.length} customers haven&apos;t responded</h3>
          <div className="flex flex-wrap gap-2">
            {noResponse.slice(0, 5).map(c => (
              <span key={c.id} className="text-xs bg-yellow-500/10 border border-yellow-500/20 text-yellow-300 px-2 py-1 rounded">
                {c.customer_name}
              </span>
            ))}
            {noResponse.length > 5 && <span className="text-xs text-yellow-500">+{noResponse.length - 5} more</span>}
          </div>
        </div>
      )}

      {/* Campaign List */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-slate-800">
          <h2 className="font-semibold">All Campaigns ({all.length})</h2>
        </div>
        {all.length === 0 ? (
          <div className="text-center py-16 text-slate-500">
            <div className="text-4xl mb-3">📤</div>
            <p>No campaigns yet. Create your first one above!</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-800">
            {all.map((c) => (
              <div key={c.id} className="flex items-center justify-between p-4">
                <div className="flex-1">
                  <p className="font-medium text-sm">{c.customer_name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {c.customer_email && `${c.customer_email} · `}
                    {new Date(c.sent_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[c.status]}`}>
                    {c.status}
                  </span>
                  <CopyButton link={`${APP_URL}/review/${c.id}`} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function CopyButton({ link }: { link: string }) {
  return (
    <div className="relative group">
      <a
        href={link}
        target="_blank"
        rel="noopener"
        className="text-xs text-slate-500 hover:text-green-400 transition-colors px-2 py-1 rounded bg-slate-800 hover:bg-slate-700"
        title={link}
      >
        Copy link
      </a>
    </div>
  )
}
