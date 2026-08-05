import Link from "next/link";
import {
    Pencil,
    Trash2,
} from "lucide-react";
import { STATS, RECENT_POSTS } from "@/data/stats&recentPosts";
import AdminNav from "@/components/admin/admin-nav/AdminNav";

export default function Dashboard(){
    return (
        <div className="flex flex-1 flex-col">
            <AdminNav variant={"common"}/>
            {/* Dashboard Main Content Area */}
            <main className="flex-1 bg-read-more p-8 text-slate-900">
            {/* Header Info */}
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-[#1E293B] dark:text-[#2c3d59]">
                        Dashboard Overview
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Welcome back! Here's what's happening with DevDiary today.
                    </p>
                </div>

                {/* Top Metric Cards */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {STATS.map((stat) => {
                        const Icon = stat.icon;
                        return (
                            <div
                                key={stat.title}
                                className="relative flex flex-col justify-between rounded-3xl bg-white p-6 text-slate-900 shadow-sm"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EBF7FC] text-primary">
                                        <Icon className="h-6 w-6" />
                                    </div>
                                    <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${stat.badgeColor}`}>
                                        {stat.percentage}
                                    </span>
                                </div>

                                <div className="mt-6">
                                    <p className="text-sm font-medium text-slate-500">
                                        {stat.title}
                                    </p>
                                    <p className="mt-1 text-3xl font-extrabold text-slate-900">
                                        {stat.value}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

            {/* Recent Posts Section */}
            <div className="mt-8 overflow-hidden rounded-3xl bg-white text-slate-900 shadow-sm">
                <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
                    <h2 className="text-lg font-bold text-slate-900">Recent Posts</h2>
                    <Link href="#" className="text-sm font-semibold text-primary hover:underline">
                        View All
                    </Link>
                </div>

                {/* Posts Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50/50 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                        <tr>
                            <th className="px-6 py-4">TITLE</th>
                            <th className="px-6 py-4">AUTHOR</th>
                            <th className="px-6 py-4">DATE</th>
                            <th className="px-6 py-4">STATUS</th>
                            <th className="px-6 py-4 text-right">ACTIONS</th>
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 font-medium">
                        {RECENT_POSTS.map((post) => (
                            <tr key={post.id} className="hover:bg-slate-50/50 transition">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <img
                                            src={post.image}
                                            alt={post.title}
                                            className="h-10 w-10 rounded-xl object-cover"
                                        />
                                        <span className="font-bold text-slate-800">
                            {post.title}
                          </span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <div
                                            className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${post.avatarBg}`}
                                        >
                                            {post.initials}
                                        </div>
                                        <span className="text-slate-600">{post.author}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-slate-500">{post.date}</td>
                                <td className="px-6 py-4">
                        <span
                            className={`rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider ${post.statusBg}`}
                        >
                          {post.status}
                        </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-3 text-slate-400">
                                        <button className="hover:text-slate-600">
                                            <Pencil className="h-4 w-4" />
                                        </button>
                                        <button className="hover:text-slate-600">
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    </div>
    )
}