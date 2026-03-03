import Link from 'next/link'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <span className="text-2xl">⭐</span>
          <span className="text-xl font-bold text-white">ReviewHarvest</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/auth" className="text-slate-400 hover:text-white transition-colors">Sign in</Link>
          <Link href="/auth" className="bg-green-500 hover:bg-green-400 text-black font-semibold px-4 py-2 rounded-lg transition-colors">
            Get Started Free
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-24 text-center">
        <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 text-green-400 px-4 py-1.5 rounded-full text-sm mb-6">
          <span>🚀</span> 3x more 5-star reviews in 30 days
        </div>
        <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
          Stop Losing Customers<br />
          <span className="text-green-400">To Bad Reviews</span>
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10">
          ReviewHarvest sends happy customers to Google. Unhappy ones to you privately. 
          Never lose another customer to a public complaint you didn't see coming.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/auth" className="bg-green-500 hover:bg-green-400 text-black font-bold px-8 py-4 rounded-xl text-lg transition-colors w-full sm:w-auto">
            Start Free — No Credit Card
          </Link>
          <span className="text-slate-500 text-sm">25 requests free every month</span>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-slate-800">
        <h2 className="text-3xl font-bold text-center mb-4">How It Works</h2>
        <p className="text-slate-400 text-center mb-16">Three simple steps to 5-star domination</p>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { step: '01', icon: '📤', title: 'Send a Link', desc: 'After serving a customer, send them your unique ReviewHarvest link via text or email. Takes 5 seconds.' },
            { step: '02', icon: '👍', title: 'Customer Rates', desc: 'Customer taps thumbs up or down. Happy? Sent to Google/Yelp. Unhappy? Private feedback form — never goes public.' },
            { step: '03', icon: '📈', title: 'You Win', desc: 'Watch your review count climb. Get private feedback from unhappy customers so you can fix issues before they go public.' },
          ].map((item) => (
            <div key={item.step} className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
              <div className="text-green-400 text-xs font-bold tracking-widest mb-4">{item.step}</div>
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Problem / Stats */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-slate-800">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">The Review Problem is Costing You</h2>
            <ul className="space-y-4 text-slate-300">
              <li className="flex items-start gap-3"><span className="text-red-400 text-xl">✗</span><span>94% of consumers say online reviews affect their buying decision</span></li>
              <li className="flex items-start gap-3"><span className="text-red-400 text-xl">✗</span><span>Unhappy customers are 3x more likely to leave a review than happy ones</span></li>
              <li className="flex items-start gap-3"><span className="text-red-400 text-xl">✗</span><span>1 star improvement = 5-9% revenue increase (Harvard Business School)</span></li>
              <li className="flex items-start gap-3"><span className="text-red-400 text-xl">✗</span><span>Your competitors are already using review generation tools</span></li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { num: '47', label: 'Avg new reviews/month' },
              { num: '3.2x', label: 'More reviews vs baseline' },
              { num: '94%', label: 'Negative reviews intercepted' },
              { num: '$2,350', label: 'Avg monthly revenue impact' },
            ].map((stat) => (
              <div key={stat.label} className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-center">
                <div className="text-3xl font-black text-green-400">{stat.num}</div>
                <div className="text-sm text-slate-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Competitor Comparison */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-slate-800">
        <h2 className="text-3xl font-bold text-center mb-4">Why ReviewHarvest?</h2>
        <p className="text-slate-400 text-center mb-12">Same results. 95% less cost.</p>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-800">
                <th className="text-left py-4 px-4 text-slate-400 font-normal">Feature</th>
                <th className="text-center py-4 px-4 text-slate-500">Birdeye</th>
                <th className="text-center py-4 px-4 text-slate-500">Podium</th>
                <th className="text-center py-4 px-4 text-green-400 font-bold">ReviewHarvest</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {[
                ['Monthly Price', '$299/mo', '$399/mo', '$19/mo ✨'],
                ['Sentiment Gate', '✓', '✓', '✓'],
                ['Review Funnel Analytics', '✓', '✓', '✓'],
                ['Private Feedback Inbox', '✓', '✓', '✓'],
                ['Setup Time', '2 weeks', '1 week', '5 minutes'],
                ['Contract Required', 'Yes (annual)', 'Yes (annual)', 'No'],
              ].map(([feature, birdeye, podium, rh]) => (
                <tr key={feature} className="hover:bg-slate-900/50">
                  <td className="py-4 px-4 text-white">{feature}</td>
                  <td className="py-4 px-4 text-center text-slate-400">{birdeye}</td>
                  <td className="py-4 px-4 text-center text-slate-400">{podium}</td>
                  <td className="py-4 px-4 text-center text-green-400 font-semibold">{rh}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-slate-800">
        <h2 className="text-3xl font-bold text-center mb-4">Simple Pricing</h2>
        <p className="text-slate-400 text-center mb-12">No hidden fees. Cancel anytime.</p>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: 'Free',
              price: '$0',
              period: '/month',
              desc: 'Perfect to try it out',
              features: ['25 review requests/month', 'Sentiment gate', 'Basic dashboard', 'Email support'],
              cta: 'Get Started Free',
              highlight: false,
            },
            {
              name: 'Pro',
              price: '$19',
              period: '/month',
              desc: 'For growing businesses',
              features: ['500 review requests/month', 'Full analytics dashboard', 'Private feedback inbox', 'Revenue impact tracking', 'Priority support'],
              cta: 'Start Pro Trial',
              highlight: true,
            },
            {
              name: 'Growth',
              price: '$39',
              period: '/month',
              desc: 'For high-volume businesses',
              features: ['Unlimited review requests', 'Everything in Pro', 'API access', 'Dedicated support', 'Custom branding'],
              cta: 'Start Growth Trial',
              highlight: false,
            },
          ].map((plan) => (
            <div key={plan.name} className={`rounded-2xl p-8 border ${plan.highlight ? 'bg-green-500/10 border-green-500 relative' : 'bg-slate-900 border-slate-800'}`}>
              {plan.highlight && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-500 text-black text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</div>}
              <div className="text-slate-400 text-sm mb-1">{plan.name}</div>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-4xl font-black">{plan.price}</span>
                <span className="text-slate-400">{plan.period}</span>
              </div>
              <p className="text-slate-400 text-sm mb-6">{plan.desc}</p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <span className="text-green-400">✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link href="/auth" className={`block text-center py-3 rounded-xl font-semibold transition-colors ${plan.highlight ? 'bg-green-500 hover:bg-green-400 text-black' : 'bg-slate-800 hover:bg-slate-700 text-white'}`}>
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-slate-800 text-center">
        <h2 className="text-4xl font-black mb-4">Ready to harvest more reviews?</h2>
        <p className="text-slate-400 mb-8">Join hundreds of local businesses turning happy customers into 5-star reviews.</p>
        <Link href="/auth" className="inline-block bg-green-500 hover:bg-green-400 text-black font-bold px-10 py-4 rounded-xl text-lg transition-colors">
          Start Free — No Credit Card Required
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center text-slate-600 text-sm">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span>⭐</span>
          <span className="font-semibold text-slate-400">ReviewHarvest</span>
        </div>
        <p>© 2026 ReviewHarvest. Smart review collection for local businesses.</p>
      </footer>
    </div>
  )
}
