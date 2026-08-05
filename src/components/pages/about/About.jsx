"use client";

import React from "react";
import Link from "next/link";
import {
    Terminal,
    Code2,
    Cpu,
    Zap,
    ArrowRight,
    CheckCircle2
} from "lucide-react";
import Image from "next/image";

// Brand Icon Helper Components (Placed outside component)
const GithubIcon = ({ className = "h-5 w-5" }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
);

const TwitterIcon = ({ className = "h-5 w-5" }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
);

const LinkedinIcon = ({ className = "h-5 w-5" }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
);

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-white text-slate-600 font-sans antialiased selection:bg-primary selection:text-white">

            {/* Subtle Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-primary/5 blur-[120px] pointer-events-none rounded-full" />

            <main className="relative max-w-5xl mx-auto px-4 py-16 md:py-24 space-y-20">

                {/* 1. Hero Section */}
                <section className="text-center space-y-6 max-w-3xl mx-auto">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
                        Documenting the journey of <span className="text-primary">Modern Software</span> Engineering
                    </h1>

                    <p className="text-base md:text-lg text-slate-600 leading-relaxed">
                        DevDiary is a developer-centric platform dedicated to practical web development, full-stack architecture, performance optimization, and real-world engineering insights.
                    </p>

                    <div className="flex items-center justify-center gap-4 pt-4">
                        <Link
                            href="/blogs"
                            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-white shadow-md shadow-primary/20 transition hover:bg-[#1d97d2] active:scale-95"
                        >
                            Explore Articles
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50 hover:text-slate-900"
                        >
                            <GithubIcon className="h-4 w-4" />
                            GitHub
                        </a>
                    </div>
                </section>

                {/* 2. Core Pillars Grid */}
                <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 space-y-4 shadow-xs hover:border-primary/40 hover:shadow-md transition">
                        <div className="h-12 w-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                            <Code2 className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900">In-Depth Tutorials</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Step-by-step technical guides covering modern stacks like Next.js, React, Node.js, databases, and state management.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 space-y-4 shadow-xs hover:border-primary/40 hover:shadow-md transition">
                        <div className="h-12 w-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                            <Cpu className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900">System Architecture</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Explorations into backend design, API architecture, database migrations, serverless functions, and edge deployments.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 space-y-4 shadow-xs hover:border-primary/40 hover:shadow-md transition">
                        <div className="h-12 w-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                            <Zap className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900">Performance & Best Practices</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Real-world benchmark discussions, memory optimization, hydration strategies, and production readiness tips.
                        </p>
                    </div>
                </section>

                {/* 3. The Story / Mission Section */}
                <section className="rounded-2xl border border-slate-200 bg-slate-50/80 p-8 md:p-12 shadow-xs relative overflow-hidden">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 text-primary font-mono text-sm font-semibold">
                                <Terminal className="h-4 w-4" />
                                <span>mission.log</span>
                            </div>
                            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                                Why DevDiary was created
                            </h2>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                The web landscape moves fast. Between framework updates, architectural paradigm shifts, and new tooling, finding clean, practical, production-ready code guides can be challenging.
                            </p>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                DevDiary serves as a living notebook—a place where real engineering challenges are solved, documented, and shared openly with the community.
                            </p>
                        </div>

                        <div className="space-y-3 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold mb-2">What you will find here</h4>
                            <ul className="space-y-2.5 text-sm text-slate-700">
                                <li className="flex items-center gap-3">
                                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                                    <span>Zero-fluff code snippets and full examples</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                                    <span>Honest trade-off analyses of new web techs</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                                    <span>Clean UI patterns using Tailwind and React</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                                    <span>Community discussions on modern engineering</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* 4. Creator / Author Bio */}
                <section className="flex flex-col md:flex-row items-center gap-8 rounded-2xl border border-slate-200 bg-slate-50/50 p-8 shadow-xs">
                    <div className="relative h-28 w-28 shrink-0 rounded-2xl overflow-hidden border-2 border-primary/40 shadow-sm">
                        <Image
                            src="/images/me3.jpg"
                            alt="Shista Chakma"
                            width={112}
                            height={112}
                            className="h-full w-full object-cover bg-slate-100"
                        />
                    </div>

                    <div className="space-y-3 text-center md:text-left flex-1">
                        <div>
                            <h3 className="text-xl font-bold text-slate-900">Shista Chakma</h3>
                            <p className="text-xs text-primary font-mono font-semibold">Creator & Lead Author</p>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Full-Stack Software Engineer passionate about React, Next.js, and server-side performance. Building DevDiary to share knowledge and connect with developers worldwide.
                        </p>

                        <div className="flex items-center justify-center md:justify-start gap-4 pt-2">
                            <a href="#" className="text-slate-400 hover:text-primary transition">
                                <GithubIcon className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-slate-400 hover:text-primary transition">
                                <TwitterIcon className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-slate-400 hover:text-primary transition">
                                <LinkedinIcon className="h-5 w-5" />
                            </a>
                        </div>
                    </div>
                </section>

                {/* 5. Call to Action Banner */}
                <section className="text-center rounded-2xl bg-linear-to-r from-slate-50 via-slate-100/80 to-slate-50 border border-slate-200 p-10 space-y-4 shadow-xs">
                    <h2 className="text-2xl font-bold text-slate-900">Have a topic or question in mind?</h2>
                    <p className="text-sm text-slate-600 max-w-md mx-auto">
                        Check out our latest articles or join the discussion in the comments.
                    </p>
                    <div className="pt-2">
                        <Link
                            href="/blogs"
                            className="inline-block rounded-full bg-primary px-8 py-3 text-xs font-bold text-white shadow-md shadow-primary/20 transition hover:bg-[#1d97d2] active:scale-95"
                        >
                            Read DevDiary Articles
                        </Link>
                    </div>
                </section>

            </main>
        </div>
    );
}