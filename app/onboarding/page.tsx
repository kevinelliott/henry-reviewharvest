'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'

const BUSINESS_TYPES = [
  { value: 'restaurant', label: '🍽️ Restaurant' },
  { value: 'salon', label: '💇 Salon / Spa' },
  { value: 'contractor', label: '🔧 Contractor' },
  { value: 'retail', label: '🛍️ Retail' },
  { value: 'medical', label: '🏥 Medical / Dental' },
  { value: 'other', label: '🏢 Other' },
]

export default function OnboardingPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    name: '',
    type: '',
    google_review_url: '',
    yelp_review_url: '',
  })

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name || !form.type || !form.google_review_url) {
      setError('Please fill in all required fields')
      return
    }
    setLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push('/auth')
      return
    }
    const { error } = await supabase.from('businesses').insert({
      user_id: user.id,
      name: form.name,
      type: form.type,
      google_review_url: form.google_review_url,
      yelp_review_url: form.yelp_review_url || null,
    })
    if (error) {
      setError(error.message)
    } else {
      router.push('/dashboard')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-[#0a0f1e] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
        <Link href="/" className="flex items-center gap-2 justify-center mb-8">
          <span className="text-2xl">⭐</span>
          <span className="text-xl font-bold text-white">ReviewHarvest</span>
        </Link>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
          <h1 className="text-2xl font-bold mb-2">Set up your business</h1>
          <p className="text-slate-400 mb-8">This takes 2 minutes. Let's get you collecting reviews.</p>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm text-slate-400 mb-2">Business Name *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({...form, name: e.target.value})}
                placeholder="Joe's Pizza"
                required
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-green-500"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-2">Business Type *</label>
              <div className="grid grid-cols-2 gap-2">
                {BUSINESS_TYPES.map((bt) => (
                  <button
                    key={bt.value}
                    type="button"
                    onClick={() => setForm({...form, type: bt.value})}
                    className={`px-4 py-3 rounded-xl text-sm font-medium border transition-colors ${
                      form.type === bt.value
                        ? 'bg-green-500/10 border-green-500 text-green-400'
                        : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    {bt.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-2">Google Review URL *</label>
              <input
                type="url"
                value={form.google_review_url}
                onChange={(e) => setForm({...form, google_review_url: e.target.value})}
                placeholder="https://g.page/r/your-business/review"
                required
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-green-500"
              />
              <p className="text-xs text-slate-500 mt-1">Search your business on Google → More reviews → Get more reviews → Copy link</p>
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-2">Yelp URL <span className="text-slate-600">(optional)</span></label>
              <input
                type="url"
                value={form.yelp_review_url}
                onChange={(e) => setForm({...form, yelp_review_url: e.target.value})}
                placeholder="https://www.yelp.com/biz/your-business"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-green-500"
              />
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-500 hover:bg-green-400 disabled:opacity-50 text-black font-bold py-3 rounded-xl transition-colors"
            >
              {loading ? 'Setting up...' : 'Launch My Dashboard →'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
