# ReviewHarvest Build Task

Build a complete micro-SaaS called "ReviewHarvest" — smart review collection for local businesses.

## Supabase Config (ALREADY CREATED - use these values)
- Project ref: uiokzieupxejnygplzoj
- URL: https://uiokzieupxejnygplzoj.supabase.co
- Anon key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVpb2t6aWV1cHhlam55Z3Bsem9qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0OTYwNzYsImV4cCI6MjA4ODA3MjA3Nn0.Q-1ZQIZqpUfK4q8mjrA2pLBXjWEol8ePNzBECNy5kus
- Service role key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVpb2t6aWV1cHhlam55Z3Bsem9qIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MjQ5NjA3NiwiZXhwIjoyMDg4MDcyMDc2fQ.NjtT0MpmMf95SNSEPS09JfU1DnXT2jZpYzz_m-eBl4o

## GitHub Repo (ALREADY CREATED)
- Repo: kevinelliott/henry-reviewharvest
- Remote already added

## Tech Stack
- Next.js 15 with App Router
- Tailwind CSS v4
- Supabase (auth + postgres + RLS)
- Deploy to Vercel

## What to Build

### Database Schema (apply via Supabase SQL editor or migration)
```sql
-- businesses table
create table businesses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users not null,
  name text not null,
  type text not null,
  google_review_url text,
  yelp_review_url text,
  created_at timestamptz default now()
);

-- campaigns table  
create type campaign_status as enum ('sent', 'opened', 'positive', 'negative', 'reviewed');
create table campaigns (
  id uuid primary key default gen_random_uuid(),
  business_id uuid references businesses not null,
  customer_name text not null,
  customer_email text,
  status campaign_status default 'sent',
  sent_at timestamptz default now(),
  opened_at timestamptz,
  responded_at timestamptz
);

-- feedback table
create table feedback (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid references campaigns not null,
  business_id uuid references businesses not null,
  rating int,
  comment text,
  created_at timestamptz default now()
);

-- RLS policies
alter table businesses enable row level security;
alter table campaigns enable row level security;
alter table feedback enable row level security;

create policy "Users own businesses" on businesses for all using (auth.uid() = user_id);
create policy "Users own campaigns" on campaigns for all using (
  business_id in (select id from businesses where user_id = auth.uid())
);
create policy "Users own feedback" on feedback for all using (
  business_id in (select id from businesses where user_id = auth.uid())
);

-- Allow public to read campaign info (for the review flow)
create policy "Public can view campaigns" on campaigns for select using (true);
-- Allow public to update campaign status (for the review flow)
create policy "Public can update campaign status" on campaigns for update using (true);
-- Allow public to insert feedback
create policy "Public can insert feedback" on feedback for insert with check (true);
```

### Pages to Build

1. **Landing page** (`/`) — Hero with "Stop losing customers to bad reviews", problem statement, how it works (3 steps: Send link → Customer rates → You collect reviews or get private feedback), competitor comparison table (Birdeye $299/mo, Podium $399/mo vs ReviewHarvest $19/mo), pricing tiers, CTA. Make it professional, dark-themed with green accents.

2. **Auth** (`/auth`) — Supabase magic link auth. Simple clean form.

3. **Onboarding** (`/onboarding`) — After first login, collect: business name, business type (restaurant/salon/contractor/retail/medical/other), Google review URL (required), Yelp URL (optional). Store in businesses table.

4. **Dashboard** (`/dashboard`) — Show:
   - Review Score card (A-F grade based on positive ratio × completion rate × volume factor)
   - Funnel stats: Sent → Opened → Responded → Positive (show % at each stage)
   - Revenue Impact: "Your X new positive reviews this month are worth ~$Y in estimated additional revenue" (formula: reviews × avg_check × 0.05 where avg_check = $50 default)
   - Sentiment trend (week over week)
   - Recent campaigns list

5. **Campaigns** (`/dashboard/campaigns`) — 
   - Create campaign form: customer name + email
   - Campaign list with status badges (sent/opened/positive/negative/reviewed)
   - Copy review link button
   - Show which customers haven't responded (Response Gap Analysis)

6. **Customer review flow** (`/review/[campaignId]`) — PUBLIC PAGE (no auth required)
   - Step 1: "How was your experience at [Business Name]?" with 👍 thumbs up / 👎 thumbs down buttons
   - If 👍: Show "Great! Would you mind sharing your experience online?" with buttons to Google Review page and Yelp (if configured). Update campaign status to 'positive'.
   - If 👎: Show private feedback form "We're sorry to hear that. Please tell us what we could do better." with comment textarea. Update campaign status to 'negative', store feedback.
   - Mobile-first design, big tappable buttons

7. **Feedback inbox** (`/dashboard/feedback`) — 
   - List of negative feedback entries with customer name, date, comment
   - Keyword extraction (simple: find top 5 most common meaningful words from all feedback comments)
   - Show "Common themes" chips at top

### Environment Variables
Create `.env.local` with:
```
NEXT_PUBLIC_SUPABASE_URL=https://uiokzieupxejnygplzoj.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVpb2t6aWV1cHhlam55Z3Bsem9qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0OTYwNzYsImV4cCI6MjA4ODA3MjA3Nn0.Q-1ZQIZqpUfK4q8mjrA2pLBXjWEol8ePNzBECNy5kus
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVpb2t6aWV1cHhlam55Z3Bsem9qIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MjQ5NjA3NiwiZXhwIjoyMDg4MDcyMDc2fQ.NjtT0MpmMf95SNSEPS09JfU1DnXT2jZpYzz_m-eBl4o
NEXT_PUBLIC_APP_URL=https://henry-reviewharvest.vercel.app
```

## Build Steps

1. Create Next.js 15 app with `npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --import-alias "@/*"` (say yes to all defaults)
2. Install `@supabase/supabase-js @supabase/ssr`
3. Create the `.env.local` file
4. Apply the database migrations to Supabase (use the supabase CLI: `supabase db push` or run SQL directly)
5. Build all the pages
6. Make sure `npm run build` passes
7. Push to GitHub: `git add -A && git commit -m "feat: complete ReviewHarvest build" && git push origin main`
8. Deploy to Vercel: `vercel --prod --yes`
9. After deploy, set env vars on Vercel too

## Design
- Color scheme: Dark navy/slate background, bright green (#22c55e) accents, white text
- Font: Inter (via next/font)
- Mobile-first responsive
- Professional SaaS look

## Important Notes
- The /review/[campaignId] route MUST work without authentication (public access)
- When campaign is opened (GET /review/[campaignId]), update status from 'sent' to 'opened'
- Use server actions or API routes for database mutations from client
- The dashboard must show REAL data from Supabase, not mock data
- After auth, check if user has a business - if not, redirect to /onboarding

When completely finished, run this command to notify:
openclaw system event --text "Done: ReviewHarvest built and deployed to Vercel" --mode now
