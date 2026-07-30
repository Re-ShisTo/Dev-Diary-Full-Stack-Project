"use client";
import Link from "next/link";
import { useState } from "react";

const NAV = [
  { label: "Overview", active: true },
  { label: "My Blogs" },
  { label: "Analytics" },
  { label: "Settings" },
];

const STATS = [
  { title: "New Posts", value: "24", subtitle: "+12% this week", tone: "bg-sky-100 text-sky-600" },
  { title: "Readers", value: "12.8K", subtitle: "+8.4% this month", tone: "bg-emerald-100 text-emerald-600" },
  { title: "Followers", value: "3.6K", subtitle: "Steady growth", tone: "bg-violet-100 text-violet-600" },
];

const RECENT = [
  { title: "Designing a clean auth experience", time: "2h ago", reads: "1.8K" },
  { title: "How I structure content systems", time: "Yesterday", reads: "920" },
  { title: "Why dev teams love simple dashboards", time: "2 days ago", reads: "640" },
];

const ACTIVITY = [
  { title: "Published a new article", time: "10 mins ago" },
  { title: "Received 128 new comments", time: "1 hour ago" },
  { title: "Your latest post hit 5K reads", time: "3 hours ago" },
];

function IconApp() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="rounded-2xl">
      <rect width="40" height="40" rx="10" fill="#24ACEB" />
      <g transform="translate(6,8)" fill="#fff">
        <rect x="0" y="0" width="12" height="10" rx="2" />
        <path d="M16 2h8v6h-8z" />
      </g>
    </svg>
  );
}

function Sidebar({ selected = "Overview" }) {
  return (
    <aside className="w-full border-b border-[#E2E8F0] bg-[#F8FAFC] p-6 lg:w-[256px] lg:border-b-0 lg:border-r">
      <div className="mb-8 flex items-center gap-3">
        <div className="h-12 w-12 rounded-2xl overflow-hidden">
          <IconApp />
        </div>
        <div>
          <p className="text-sm font-medium text-slate-500">Workspace</p>
          <p className="text-lg font-semibold text-slate-900">DevDiary</p>
        </div>
      </div>

      <nav className="space-y-2">
        {NAV.map((n) => (
          <Link
            key={n.label}
            href="/dashborad"
            className={`flex items-center rounded-2xl px-4 py-3 text-sm font-medium transition ${
              n.active ? "bg-[#24ACEB] text-white shadow-sm" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <span className={`mr-3 h-2.5 w-2.5 rounded-full ${n.active ? "bg-white" : "bg-[#94a3b8]"}`} />
            {n.label}
          </Link>
        ))}
      </nav>

      <div className="mt-10 rounded-[24px] border border-[#E2E8F0] bg-white p-4 shadow-sm">
        <p className="text-sm font-semibold text-slate-800">Weekly goal</p>
        <p className="mt-2 text-3xl font-bold text-slate-900">78%</p>
        <div className="mt-3 h-2 rounded-full bg-slate-100">
          <div className="h-2 w-[78%] rounded-full bg-[#24ACEB]" />
        </div>
      </div>

      {/* small footer icons shown in svg left column */}
      <div className="mt-8 grid grid-cols-3 gap-3">
        <div className="h-10 w-10 rounded-lg bg-white border border-[#E2E8F0] flex items-center justify-center">A</div>
        <div className="h-10 w-10 rounded-lg bg-white border border-[#E2E8F0] flex items-center justify-center">B</div>
        <div className="h-10 w-10 rounded-lg bg-white border border-[#E2E8F0] flex items-center justify-center">C</div>
      </div>
    </aside>
  );
}

function StatCard({ title, value, subtitle, tone }) {
  return (
    <div className="rounded-[24px] border border-[#E2E8F0] bg-[#FCFDFF] p-5">
      <div className={`inline-flex rounded-2xl px-3 py-2 text-sm font-semibold ${tone}`}>{title}</div>
      <p className="mt-4 text-3xl font-bold text-slate-900">{value}</p>
      <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
    </div>
  );
}

function PerformanceCard() {
  const bars = [36, 56, 64, 74, 68, 88, 42];
  return (
    <div className="rounded-[28px] border border-[#E2E8F0] bg-slate-900 p-6 text-white">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-300">Performance</p>
          <h2 className="mt-2 text-2xl font-semibold">Your latest growth</h2>
        </div>
        <div className="rounded-2xl bg-white/10 px-3 py-2 text-sm">+18.2%</div>
      </div>
n      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl bg-white/10 p-4">
          <p className="text-sm text-slate-300">Visitors</p>
          <p className="mt-2 text-2xl font-bold">8.4K</p>
        </div>
        <div className="rounded-2xl bg-white/10 p-4">
          <p className="text-sm text-slate-300">Engagement</p>
          <p className="mt-2 text-2xl font-bold">64%</p>
        </div>
        <div className="rounded-2xl bg-white/10 p-4">
          <p className="text-sm text-slate-300">Subscribers</p>
          <p className="mt-2 text-2xl font-bold">1.2K</p>
        </div>
      </div>

      <div className="mt-6 flex items-end gap-3 rounded-[24px] bg-white/10 p-4" style={{ minHeight: 96 }}>
        {bars.map((h, i) => (
          <div key={i} className="flex-1 rounded-t-2xl bg-[#24ACEB]" style={{ height: `${h}px` }} />
        ))}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [q, setQ] = useState("");
  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto flex max-w-7xl flex-col overflow-hidden rounded-[32px] border border-[#E2E8F0] bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)] lg:flex-row">
        <Sidebar />
        <main className="flex-1 p-6 sm:p-8">
          <header className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-sky-500">Dashboard</p>
              <h1 className="mt-2 text-3xl font-bold text-slate-900">Welcome back, Alex</h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm text-slate-500 flex items-center">
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles" className="bg-transparent outline-none text-sm" />
              </div>
              <Link href="/dashborad" className="inline-flex items-center justify-center rounded-2xl bg-[#24ACEB] px-5 py-3 text-sm font-semibold text-white">Create New Post</Link>
            </div>
          </header>

          <section className="grid gap-4 md:grid-cols-3">
            {STATS.map((s) => (
              <StatCard key={s.title} title={s.title} value={s.value} subtitle={s.subtitle} tone={s.tone} />
            ))}
          </section>

          <section className="mt-6 grid gap-6 xl:grid-cols-[1.7fr_1fr]">
            <PerformanceCard />
            <div className="rounded-[28px] border border-[#E2E8F0] bg-white p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-slate-900">Recent posts</h2>
                <a href="#" className="text-sm font-medium text-sky-600">View all</a>
              </div>

              <div className="mt-4 space-y-3">
                {RECENT.map((p) => (
                  <div key={p.title} className="rounded-2xl bg-[#F8FAFC] p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-semibold text-slate-800">{p.title}</p>
                        <p className="mt-1 text-sm text-slate-500">{p.time}</p>
                      </div>
                      <span className="text-sm font-medium text-slate-600">{p.reads} reads</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-[28px] border border-[#E2E8F0] bg-[#FCFDFF] p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-slate-900">Activity feed</h2>
                <span className="text-sm text-slate-500">Live</span>
              </div>
              <div className="mt-4 space-y-3">
                {ACTIVITY.map((a) => (
                  <div key={a.title} className="flex items-center justify-between rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3">
                    <div>
                      <p className="font-medium text-slate-800">{a.title}</p>
                      <p className="text-sm text-slate-500">{a.time}</p>
                    </div>
                    <div className="h-2.5 w-2.5 rounded-full bg-[#24ACEB]" />
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] border border-[#E2E8F0] bg-white p-6">
              <h2 className="text-xl font-semibold text-slate-900">Quick actions</h2>
              <div className="mt-4 space-y-3">
                {['Write a new post', 'Upload media', 'Schedule publish', 'View analytics'].map((action) => (
                  <button key={action} type="button" className="flex w-full items-center justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-left text-sm font-medium text-slate-700">
                    <span>{action}</span>
                    <span className="text-slate-400">→</span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}