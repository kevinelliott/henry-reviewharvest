import { createClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/auth')
  }

  const { data: business } = await supabase
    .from('businesses')
    .select('*')
    .eq('user_id', user.id)
    .single()

  if (!business) {
    redirect('/onboarding')
  }

  async function signOut() {
    'use server'
    const supabase = await createClient()
    await supabase.auth.signOut()
    redirect('/auth')
  }

  return (
    <div className="min-h-screen bg-[#0a0f1e] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col p-4 fixed h-full">
        <Link href="/dashboard" className="flex items-center gap-2 mb-8 p-2">
          <span className="text-xl">⭐</span>
          <span className="font-bold text-white">ReviewHarvest</span>
        </Link>
        <div className="mb-6 px-2">
          <p className="text-xs text-slate-600 mb-1">BUSINESS</p>
          <p className="text-sm font-medium text-white truncate">{business.name}</p>
        </div>
        <nav className="space-y-1 flex-1">
          {[
            { href: '/dashboard', label: '📊 Dashboard', exact: true },
            { href: '/dashboard/campaigns', label: '📤 Campaigns' },
            { href: '/dashboard/feedback', label: '💬 Feedback Inbox' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center px-3 py-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors text-sm"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <form action={signOut}>
          <button type="submit" className="w-full text-left px-3 py-2.5 rounded-lg text-slate-600 hover:text-slate-400 transition-colors text-sm">
            Sign out
          </button>
        </form>
      </aside>
      {/* Main */}
      <main className="flex-1 ml-64 p-8">
        {children}
      </main>
    </div>
  )
}
