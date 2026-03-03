'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'

type Step = 'gate' | 'positive' | 'negative' | 'negative-thanks'

interface Props {
  campaignId: string
  businessName: string
  googleUrl: string | null
  yelpUrl: string | null
}

export default function ReviewFlow({ campaignId, businessName, googleUrl, yelpUrl }: Props) {
  const [step, setStep] = useState<Step>('gate')
  const [comment, setComment] = useState('')
  const [rating, setRating] = useState(0)
  const [loading, setLoading] = useState(false)

  async function handlePositive() {
    setLoading(true)
    await supabase
      .from('campaigns')
      .update({ status: 'positive', responded_at: new Date().toISOString() })
      .eq('id', campaignId)
    setStep('positive')
    setLoading(false)
  }

  async function handleNegative() {
    setLoading(true)
    await supabase
      .from('campaigns')
      .update({ status: 'negative', responded_at: new Date().toISOString() })
      .eq('id', campaignId)
    setStep('negative')
    setLoading(false)
  }

  async function submitFeedback(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    // Get business_id from campaign
    const { data: campaign } = await supabase
      .from('campaigns')
      .select('business_id')
      .eq('id', campaignId)
      .single()
    
    await supabase.from('feedback').insert({
      campaign_id: campaignId,
      business_id: campaign!.business_id,
      rating: rating || null,
      comment: comment || null,
    })
    setStep('negative-thanks')
    setLoading(false)
  }

  return (
    <div className="w-full max-w-sm">
      {/* Logo */}
      <div className="text-center mb-8">
        <span className="text-3xl">⭐</span>
      </div>

      {step === 'gate' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center">
          <h1 className="text-xl font-bold mb-2">How was your experience</h1>
          <p className="text-slate-400 mb-2">at</p>
          <p className="text-2xl font-black text-white mb-8">{businessName}?</p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={handlePositive}
              disabled={loading}
              className="flex-1 bg-green-500/10 border-2 border-green-500 hover:bg-green-500 text-green-400 hover:text-white font-bold py-6 rounded-2xl text-4xl transition-all disabled:opacity-50"
            >
              👍
            </button>
            <button
              onClick={handleNegative}
              disabled={loading}
              className="flex-1 bg-red-500/10 border-2 border-red-500/50 hover:bg-red-500 text-red-400 hover:text-white font-bold py-6 rounded-2xl text-4xl transition-all disabled:opacity-50"
            >
              👎
            </button>
          </div>
          <p className="text-xs text-slate-600 mt-6">Tap to share your experience</p>
        </div>
      )}

      {step === 'positive' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center">
          <div className="text-5xl mb-4">🎉</div>
          <h2 className="text-xl font-bold mb-2">So glad you enjoyed it!</h2>
          <p className="text-slate-400 mb-8">Would you mind sharing your experience? It helps others find us.</p>
          <div className="space-y-3">
            {googleUrl && (
              <a
                href={googleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full bg-white hover:bg-gray-100 text-gray-900 font-semibold py-4 rounded-xl transition-colors"
              >
                <span className="text-xl">🔵</span>
                Leave a Google Review
              </a>
            )}
            {yelpUrl && (
              <a
                href={yelpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full bg-red-600 hover:bg-red-500 text-white font-semibold py-4 rounded-xl transition-colors"
              >
                <span className="text-xl">🌟</span>
                Review on Yelp
              </a>
            )}
          </div>
          <p className="text-xs text-slate-600 mt-6">Thank you for being a great customer! 💚</p>
        </div>
      )}

      {step === 'negative' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
          <div className="text-4xl text-center mb-4">😔</div>
          <h2 className="text-xl font-bold mb-2 text-center">We&apos;re sorry to hear that</h2>
          <p className="text-slate-400 mb-6 text-center text-sm">Your feedback goes directly to the owner. Please help us improve.</p>
          <form onSubmit={submitFeedback} className="space-y-4">
            <div>
              <p className="text-sm text-slate-400 mb-2">Rating</p>
              <div className="flex gap-2 justify-center">
                {[1,2,3,4,5].map(i => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setRating(i)}
                    className={`text-2xl transition-colors ${i <= rating ? 'text-yellow-400' : 'text-slate-700 hover:text-yellow-400'}`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-2">What could we do better?</label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Tell us what happened..."
                rows={4}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-green-500 text-sm resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading || (!comment && !rating)}
              className="w-full bg-green-500 hover:bg-green-400 disabled:opacity-50 text-black font-bold py-3 rounded-xl transition-colors"
            >
              {loading ? 'Sending...' : 'Send Feedback'}
            </button>
          </form>
        </div>
      )}

      {step === 'negative-thanks' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center">
          <div className="text-5xl mb-4">🙏</div>
          <h2 className="text-xl font-bold mb-2">Thank you for your feedback</h2>
          <p className="text-slate-400">The owner will review this personally. We appreciate you giving us a chance to improve.</p>
        </div>
      )}

      <p className="text-center text-xs text-slate-700 mt-6">Powered by ReviewHarvest</p>
    </div>
  )
}
