"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Calendar, Clock, MessageSquare } from "lucide-react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

export default function BlogPostPage() {
    const [comment, setComment] = useState("");
    const codeSnippet = `// This is a Server Component by default
async function BlogList() {
  const posts = await db.query('SELECT * FROM posts');

  return (
    <div>
      {posts.map(post => (
        <PostCard key={post.id} title={post.title} />
      ))}
    </div>
  );
}`;

    return (
        <div className="min-h-screen font-sans antialiased selection:bg-primary selection:text-white">
            <article className="max-w-6xl mx-auto px-4 py-12 md:py-16">

                {/* Hero Section */}
                <div className="relative rounded-2xl overflow-hidden mb-8 border border-slate-800/60 shadow-2xl bg-[#111827]">
                    {/* Header Banner Image */}
                    <div className="relative w-full">
                        <Image
                            src="/images/blogHero.svg"
                            width={1400}
                            height={800}
                            alt="Code Editor"
                            className="w-full h-full object-cover"
                        />
                        {/* Overlay Title & Category */}
                    </div>
                </div>

                {/* Author & Meta Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800/80 text-sm">
                    <div className="flex items-center gap-3">
                        <div className="relative h-10 w-10 rounded-full overflow-hidden border border-slate-700">
                            <img
                                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex"
                                alt="Alex Rivera"
                                className="h-full w-full object-cover bg-slate-800"
                            />
                        </div>
                        <div>
                            <p className="font-semibold text-white leading-tight">Alex Rivera</p>
                            <p className="text-xs text-slate-500">Senior Frontend Engineer @ Vercel</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-6 text-xs text-slate-400 font-medium">
                        <div className="flex items-center gap-1.5">
                            <Calendar className="h-4 w-4 text-slate-500" />
                            <span>Oct 24, 2023</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Clock className="h-4 w-4 text-slate-500" />
                            <span>5 min read</span>
                        </div>
                    </div>
                </div>

                {/* Article Body Content */}
                <div className="mt-8 space-y-6 leading-relaxed text-base font-normal">
                    <p className="first-letter:text-4xl first-letter:font-extrabold  first-letter:float-left first-letter:mr-3 first-letter:mt-1">
                        React Server Components (RSC) represent a paradigm shift in how we think about building web applications. For years, we've navigated the tension between client-side interactivity and server-side performance. RSCs bridge this gap by allowing components to execute exclusively on the server, sending only the necessary UI structure to the client without the weight of the component's JavaScript logic.
                    </p>

                    <h2 className="text-2xl font-bold text-white pt-4">Why Server Components?</h2>

                    <p>
                        The primary motivation is performance. In a traditional React app, every component you write is bundled and sent to the browser. As your application grows, so does your bundle size. With Server Components, you can perform heavy data fetching or use large libraries on the server, and the client only receives the final rendered output.
                    </p>

                    {/* Blockquote Card */}
                    <div className="my-6 rounded-xl border-l-4 border-primary bg-[#111827]/80 p-5 shadow-inner">
                        <p className="italic text-sm md:text-base text-white leading-relaxed">
                            "Server Components are not a replacement for Client Components. They are a powerful addition to your toolkit that helps you optimize the critical path of your application."
                        </p>
                    </div>

                    <h2 className="text-2xl font-bold pt-4">The Syntax</h2>

                    <p>
                        Implementing a Server Component is surprisingly simple. By default, in frameworks like Next.js, all components are Server Components unless explicitly marked with the <code className="bg-slate-800 text-primary px-1.5 py-0.5 rounded text-sm font-mono">'use client'</code> directive.
                    </p>

                    {/* Code Block */}
                    <div className="my-4 overflow-hidden rounded-xl border border-slate-800 shadow-xl">
                            <SyntaxHighlighter
                                language="jsx"
                                style={vscDarkPlus}
                                customStyle={{ margin: 0, padding: '1.25rem', fontSize: '0.875rem' }}
                            >
                                {codeSnippet}
                            </SyntaxHighlighter>
                    </div>
                    <p>
                        Notice how we can use <code className="text-primary font-mono">async/await</code> directly within the component body. This eliminates the need for <code className="text-primary font-mono">useEffect</code> hooks and complex state management just to fetch initial data.
                    </p>

                    <h3 className="text-lg font-bold pt-4">Best Practices</h3>

                    <ul className="list-disc list-inside space-y-2 pl-2">
                        <li>Keep data fetching as close to the component as possible.</li>
                        <li>Use Client Components only for interactivity (forms, buttons, state).</li>
                        <li>Pass serializable data from Server to Client components.</li>
                        <li>Leverage Suspense for granular loading states.</li>
                    </ul>

                </div>

                {/* Divider */}
                <hr className="my-12 border-slate-800/80" />

                {/* Comments Section */}
                <section className="space-y-8">
                    <div className="flex items-center gap-2 font-bold text-xl">
                        <MessageSquare className="h-5 w-5 text-primary" />
                        <h2>Discussion (3)</h2>
                    </div>

                    {/* Leave a Comment Box (White Contrast Card) */}
                    <div className="rounded-2xl p-6 shadow-xl text-slate-900">
                        <h3 className="text-base font-bold text-slate-900 mb-3">Leave a comment</h3>
                        <textarea
                            rows={4}
                            placeholder="What are your thoughts on RSC?"
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            className="w-full rounded-xl border p-4 text-sm outline-none transition focus:border-primary focus:bg-white focus:ring-1 focus:ring-primary placeholder-slate-400 resize-none"
                        />
                        <div className="mt-4 flex justify-end">
                            <button className="rounded-full bg-primary px-6 py-2.5 text-xs font-bold  shadow-md transition hover:bg-[#1d97d2] active:scale-95">
                                Post Comment
                            </button>
                        </div>
                    </div>

                    {/* Comments List */}
                    <div className="space-y-6 pt-4">
                        {/* Comment 1 */}
                        <div className="flex gap-4">
                            <div className="h-9 w-9 shrink-0 rounded-full overflow-hidden bg-slate-800 border border-slate-700">
                                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" alt="Sarah Chen" className="h-full w-full object-cover" />
                            </div>
                            <div className="flex-1 space-y-1">
                                <div className="flex items-center gap-2">
                                    <span className="text-sm font-bold">Sarah Chen</span>
                                    <span className="text-xs text-slate-500">2 hours ago</span>
                                </div>
                                <p className="text-sm leading-relaxed">
                                    Great article! I've been struggling with the hydration mismatch errors lately. Do you have any tips on how to debug them effectively when using RSC?
                                </p>
                                <button className="text-xs font-semibold text-primary hover:underline pt-1">
                                    Reply
                                </button>

                                {/* Reply from Author (Nested) */}
                                <div className="mt-4 pl-4 border-l-2 border-slate-800 flex gap-3 pt-2">
                                    <div className="h-8 w-8 shrink-0 rounded-full overflow-hidden bg-slate-800 border border-slate-700">
                                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="Alex Rivera" className="h-full w-full object-cover" />
                                    </div>
                                    <div className="flex-1 space-y-1">
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm font-bold ">Alex Rivera</span>
                                            <span className="rounded bg-primary/20 px-1.5 py-0.5 text-[10px] font-bold text-primary">Author</span>
                                            <span className="text-xs text-slate-500">1 hour ago</span>
                                        </div>
                                        <p className="text-sm leading-relaxed">
                                            Hey Sarah! Hydration errors usually happen when the server HTML doesn't match the first client render. Check for browser-only globals like <code className="text-primary bg-slate-800/80 px-1 rounded text-xs">window</code> or <code className="text-primary bg-slate-800/80 px-1 rounded text-xs">localStorage</code> being used outside of <code className="text-primary bg-slate-800/80 px-1 rounded text-xs">useEffect</code>.
                                        </p>
                                        <button className="text-xs font-semibold text-primary hover:underline pt-1">
                                            Reply
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Comment 2 */}
                        <div className="flex gap-4 pt-2">
                            <div className="h-9 w-9 shrink-0 rounded-full overflow-hidden bg-slate-800 border border-slate-700">
                                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=James" alt="James Wilson" className="h-full w-full object-cover" />
                            </div>
                            <div className="flex-1 space-y-1">
                                <div className="flex items-center gap-2">
                                    <span className="text-sm font-bold">James Wilson</span>
                                    <span className="text-xs text-slate-500">5 hours ago</span>
                                </div>
                                <p className="text-sm leading-relaxed">
                                    The shift towards RSC feels like we're coming full circle back to PHP/Rails but with the power of React's component model. Interesting times ahead!
                                </p>
                                <button className="text-xs font-semibold text-primary hover:underline pt-1">
                                    Reply
                                </button>
                            </div>
                        </div>

                    </div>
                </section>

            </article>
        </div>
    );
}