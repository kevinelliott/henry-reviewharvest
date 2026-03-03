import { createClient } from '@/lib/supabase-server'

function extractKeywords(comments: string[]): string[] {
  const stopWords = new Set(['the','a','an','is','it','in','on','at','to','for','of','and','or','but','not','was','were','are','be','been','this','that','with','have','had','has','i','my','me','we','our','they','them','their','he','she','his','her','very','so','as','up','out','if','its','no','do','did','dont'])
  const freq: Record<string, number> = {}
  comments.forEach(comment => {
    comment.toLowerCase().replace(/[^a-z\s]/g, '').split(/\s+/).forEach(word => {
      if (word.length > 3 && !stopWords.has(word)) {
        freq[word] = (freq[word] || 0) + 1
      }
    })
  })
  return Object.entries(freq)
    .sort(([,a],[,b]) => b - a)
    .slice(0, 8)
    .map(([word]) => word)
}

export default async function FeedbackPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const { data: business } = await supabase.from('businesses').select('id,name').eq('user_id', user!.id).single()
  
  const { data: feedbackRaw } = await supabase
    .from('feedback')
    .select('*, campaigns(customer_name, customer_email)')
    .eq('business_id', business!.id)
    .order('created_at', { ascending: false })

  const feedback = feedbackRaw || []
  const comments = feedback.map(f => f.comment || '').filter(Boolean)
  const keywords = extractKeywords(comments)

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Feedback Inbox</h1>
      <p className="text-slate-400 text-sm mb-8">Private feedback from unhappy customers — never goes public</p>

      {/* Common Themes */}
      {keywords.length > 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
          <h2 className="font-semibold mb-3">🔍 Common Themes</h2>
          <div className="flex flex-wrap gap-2">
            {keywords.map(kw => (
              <span key={kw} className="bg-red-500/10 border border-red-500/20 text-red-300 text-sm px-3 py-1 rounded-full">
                {kw}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Feedback List */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-slate-800">
          <h2 className="font-semibold">All Feedback ({feedback.length})</h2>
        </div>
        {feedback.length === 0 ? (
          <div className="text-center py-16 text-slate-500">
            <div className="text-4xl mb-3">🎉</div>
            <p>No negative feedback yet! Keep up the great work.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-800">
            {feedback.map((f) => (
              <div key={f.id} className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-medium text-sm">{(f.campaigns as any)?.customer_name || 'Unknown'}</p>
                    <p className="text-xs text-slate-500">{new Date(f.created_at).toLocaleDateString()}</p>
                  </div>
                  {f.rating && (
                    <div className="flex">
                      {[1,2,3,4,5].map(i => (
                        <span key={i} className={i <= f.rating! ? 'text-yellow-400' : 'text-slate-700'}>★</span>
                      ))}
                    </div>
                  )}
                </div>
                {f.comment && (
                  <p className="text-sm text-slate-300 bg-slate-800 rounded-lg p-3 mt-2">{f.comment}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
