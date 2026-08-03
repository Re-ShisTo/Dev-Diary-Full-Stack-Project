"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
    LayoutDashboard,
    Users,
    FileText,
    BarChart2,
    Settings,
    Search,
    UserPlus,
    Bell,
    Pencil,
    UserCheck,
    Trash2,
    TrendingUp,
    ShieldCheck,
    UserCheck2,
    LogOut,
} from "lucide-react";

const NAV_ITEMS = [
    { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { label: "Users", href: "/admin/users", icon: Users, active: true },
    { label: "Articles", href: "/admin/articles", icon: FileText },
    { label: "Analytics", href: "/admin/analytics", icon: BarChart2 },
    { label: "Settings", href: "/admin/settings", icon: Settings },
];

const INITIAL_USERS = [
    {
        id: 1,
        name: "Sarah Chen",
        email: "sarah.c@devdiary.com",
        role: "Admin",
        joinDate: "Oct 12, 2023",
        avatarBg: "bg-[#B0C4DE]",
    },
    {
        id: 2,
        name: "Marcus Johnson",
        email: "marcus.j@devdiary.com",
        role: "Editor",
        joinDate: "Nov 05, 2023",
        avatarBg: "bg-[#2F4F4F]",
    },
    {
        id: 3,
        name: "Elena Rodriguez",
        email: "elena.r@devdiary.com",
        role: "Author",
        joinDate: "Dec 15, 2023",
        avatarBg: "bg-[#708090]",
    },
    {
        id: 4,
        name: "David Kim",
        email: "david.k@devdiary.com",
        role: "Author",
        joinDate: "Jan 20, 2024",
        avatarBg: "bg-[#36454F]",
    },
];

const ROLE_STYLES = {
    Admin: "bg-[#E6F4EA] text-[#1E8E3E]",
    Editor: "bg-[#F1E8FF] text-[#8E24AA]",
    Author: "bg-[#E6F4EA] text-[#34A853]",
};

export default function UserManagementPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [users, setUsers] = useState(INITIAL_USERS);

    const filteredUsers = useMemo(() => {
        return users.filter(
            (user) =>
                user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                user.role.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [users, searchQuery]);

    const handleDeleteUser = (id) => {
        setUsers((prev) => prev.filter((user) => user.id !== id));
    };

    return (
            <div className="flex flex-1 flex-col">
                {/* Top Header */}
                <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-8">
                    <h2 className="text-base font-bold text-slate-800">
                        User Management
                    </h2>

                    <div className="flex items-center gap-4">
                        <div className="relative flex items-center">
                            <Bell className="h-5 w-5 text-slate-400 cursor-pointer hover:text-slate-600" />
                            <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-red-500" />
                        </div>

                        <button className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#1d97d2] transition">
                            <UserPlus className="h-4 w-4" />
                            Invite User
                        </button>
                    </div>
                </header>

                {/* Main Content */}
                <main className="flex-1 p-8">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h1 className="text-3xl font-extrabold text-slate-900">Users</h1>
                            <p className="mt-1 text-sm text-slate-500">
                                Manage team members and their access levels within the community.
                            </p>
                        </div>

                        <div className="relative w-full sm:w-80">
                            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search by name, email or role..."
                                className="w-full rounded-full border  bg-white py-2 pl-10 pr-4 text-sm text-slate-800 outline-none transition focus:border-primary focus:ring-1 focus:ring-primary"
                            />
                        </div>
                    </div>

                    {/* Table Container */}
                    <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200">
                            <tr>
                                <th className="px-6 py-4">USER</th>
                                <th className="px-6 py-4">ROLE</th>
                                <th className="px-6 py-4">JOIN DATE</th>
                                <th className="px-6 py-4 text-right">ACTIONS</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 font-medium">
                            {filteredUsers.length > 0 ? (
                                filteredUsers.map((user) => (
                                    <tr key={user.id} className="hover:bg-slate-50/60 transition">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className={`h-10 w-10 rounded-full ${user.avatarBg}`} />
                                                <div>
                                                    <p className="font-bold text-slate-900">{user.name}</p>
                                                    <p className="text-xs text-slate-400">{user.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${ROLE_STYLES[user.role]}`}>
                          {user.role}
                        </span>
                                        </td>
                                        <td className="px-6 py-4 text-slate-600">{user.joinDate}</td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-3 text-slate-400">
                                                <button className="hover:text-slate-600 transition" title="Edit">
                                                    <Pencil className="h-4 w-4" />
                                                </button>
                                                <button className="hover:text-slate-600 transition" title="Permissions">
                                                    <UserCheck className="h-4 w-4" />
                                                </button>
                                                <button onClick={() => handleDeleteUser(user.id)} className="hover:text-red-600 transition" title="Delete">
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="px-6 py-8 text-center text-sm text-slate-400">
                                        No users match your search criteria.
                                    </td>
                                </tr>
                            )}
                            </tbody>
                        </table>

                        {/* Pagination Bar */}
                        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50/50 px-6 py-4 text-sm text-slate-500">
                            <span>Showing 1 to {filteredUsers.length} of 24 users</span>
                            <div className="flex items-center gap-2">
                                <button
                                    disabled={currentPage === 1}
                                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                                >
                                    Previous
                                </button>
                                <button
                                    onClick={() => setCurrentPage(1)}
                                    className={`h-7 w-7 rounded-full text-xs font-bold transition ${
                                        currentPage === 1 ? "bg-primary text-white" : "text-slate-600 hover:bg-slate-200"
                                    }`}
                                >
                                    1
                                </button>
                                <button
                                    onClick={() => setCurrentPage(2)}
                                    className={`h-7 w-7 rounded-full text-xs font-bold transition ${
                                        currentPage === 2 ? "bg-primary text-white" : "text-slate-600 hover:bg-slate-200"
                                    }`}
                                >
                                    2
                                </button>
                                <button
                                    onClick={() => setCurrentPage((p) => p + 1)}
                                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Metric Cards */}
                    <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                                <Users className="h-4 w-4" />
                                TOTAL USERS
                            </div>
                            <p className="mt-3 text-3xl font-extrabold text-slate-900">1,284</p>
                            <div className="mt-2 flex items-center gap-1 text-xs font-semibold text-emerald-600">
                                <TrendingUp className="h-3.5 w-3.5" />
                                <span>+12% from last month</span>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                                <UserCheck2 className="h-4 w-4" />
                                ACTIVE TODAY
                            </div>
                            <p className="mt-3 text-3xl font-extrabold text-slate-900">452</p>
                            <p className="mt-2 text-xs font-medium text-slate-400">Consistent engagement</p>
                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                                <ShieldCheck className="h-4 w-4" />
                                ADMINS/EDITORS
                            </div>
                            <p className="mt-3 text-3xl font-extrabold text-slate-900">18</p>
                            <p className="mt-2 text-xs font-medium text-slate-400">High privilege accounts</p>
                        </div>
                    </div>
                </main>
            </div>
    );
}