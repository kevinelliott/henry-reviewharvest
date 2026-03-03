import { createClient } from '@/lib/supabase-server'

function getReviewScore(positiveRatio: number, completionRate: number, volume: number): string {
  const volumeFactor = Math.min(volume / 50, 1)
  const score = (positiveRatio * 0.5 + completionRate * 0.3 + volumeFactor * 0.2) * 100
  if (score >= 90) return 'A+'
  if (score >= 80) return 'A'
  if (score >= 70) return 'B'
  if (score >= 60) return 'C'
  if (score >= 50) return 'D'
  return 'F'
}

function getScoreColor(grade: string): string {
  if (grade.startsWith('A')) return 'text-green-400'
  if (grade.startsWith('B')) return 'text-blue-400'
  if (grade.startsWith('C')) return 'text-yellow-400'
  return 'text-red-400'
}

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const { data: business } = await supabase.from('businesses').select('*').eq('user_id', user!.id).single()
  const { data: campaigns } = await supabase.from('campaigns').select('*').eq('business_id', business!.id)

  const all = campaigns || []
  const total = all.length
  const opened = all.filter(c => ['opened','positive','negative','reviewed'].includes(c.status)).length
  const positive = all.filter(c => ['positive','reviewed'].includes(c.status)).length
  const negative = all.filter(c => c.status === 'negative').length
  const reviewed = all.filter(c => c.status === 'reviewed').length

  const positiveRatio = total > 0 ? positive / Math.max(opened, 1) : 0
  const completionRate = total > 0 ? opened / total : 0
  const grade = getReviewScore(positiveRatio, completionRate, total)
  const scoreColor = getScoreColor(grade)

  // This month
  const thisMonth = new Date()
  thisMonth.setDate(1)
  const monthlyPositive = all.filter(c => 
    ['positive','reviewed'].includes(c.status) && new Date(c.sent_at) >= thisMonth
  ).length
  const revenueImpact = monthlyPositive * 50 * 0.05 * 12 // annual

  const recent = all.slice(-5).reverse()

  const statusColors: Record<string, string> = {
    sent: 'bg-slate-700 text-slate-300',
    opened: 'bg-blue-500/20 text-blue-400',
    positive: 'bg-green-500/20 text-green-400',
    negative: 'bg-red-500/20 text-red-400',
    reviewed: 'bg-purple-500/20 text-purple-400',
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-slate-400 text-sm">Welcome back! Here's how {business.name} is doing.</p>
        </div>
      </div>

      {/* Score + Funnel */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {/* Review Score */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Review Score</p>
          <div className={`text-6xl font-black ${scoreColor}`}>{grade}</div>
          <p className="text-xs text-slate-600 mt-2">Based on {total} requests</p>
        </div>
        {/* Funnel Stats */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-3">Review Funnel</p>
          <div className="space-y-2">
            {[
              { label: 'Sent', count: total, color: 'bg-slate-600' },
              { label: 'Opened', count: opened, color: 'bg-blue-500', pct: total > 0 ? Math.round(opened/total*100) : 0 },
              { label: 'Positive', count: positive, color: 'bg-green-500', pct: total > 0 ? Math.round(positive/total*100) : 0 },
              { label: 'Reviewed', count: reviewed, color: 'bg-purple-500', pct: total > 0 ? Math.round(reviewed/total*100) : 0 },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between text-sm">
                <span className="text-slate-400">{item.label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-white font-medium">{item.count}</span>
                  {item.pct !== undefined && <span className="text-xs text-slate-600">{item.pct}%</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Sentiment */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-3">Sentiment Split</p>
          <div className="flex items-center justify-around mt-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400">{positive}</div>
              <div className="text-xs text-slate-500 mt-1">👍 Positive</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-red-400">{negative}</div>
              <div className="text-xs text-slate-500 mt-1">👎 Negative</div>
            </div>
          </div>
          {(positive + negative) > 0 && (
            <div className="mt-4 h-2 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-green-500 rounded-full"
                style={{ width: `${Math.round(positive/(positive+negative)*100)}%` }}
              />
            </div>
          )}
        </div>
        {/* Revenue Impact */}
        <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-6">
          <p className="text-xs text-green-400 uppercase tracking-wider mb-2">Revenue Impact</p>
          <div className="text-3xl font-black text-green-400">${revenueImpact.toLocaleString()}</div>
          <p className="text-xs text-slate-400 mt-2">
            Est. annual from {monthlyPositive} positive reviews this month
          </p>
          <p className="text-xs text-slate-600 mt-2">Based on Harvard Business School: 1⭐ = 5-9% revenue lift</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <h2 className="font-semibold mb-4">Recent Activity</h2>
        {recent.length === 0 ? (
          <div className="text-center py-12 text-slate-500">
            <div className="text-4xl mb-3">📤</div>
            <p>No campaigns yet. Create your first one!</p>
            <a href="/dashboard/campaigns" className="inline-block mt-4 bg-green-500 hover:bg-green-400 text-black font-semibold px-4 py-2 rounded-lg text-sm transition-colors">
              Create Campaign
            </a>
          </div>
        ) : (
          <div className="divide-y divide-slate-800">
            {recent.map((c) => (
              <div key={c.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium text-sm">{c.customer_name}</p>
                  <p className="text-xs text-slate-500">{new Date(c.sent_at).toLocaleDateString()}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[c.status]}`}>
                  {c.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
