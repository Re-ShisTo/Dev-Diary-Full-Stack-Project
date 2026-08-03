"use client";

import React from "react";
import Link from "next/link";
import {
    User,
    Settings,
    Shield,
    Bell,
    BarChart,
    LogOut,
} from "lucide-react";
// import {usePathname} from "next/navigation";

export default function SettingsSidebar(){

    // const pathname = usePathname();
    // const isActiveLink = (href)=>{
    //     if(href === "/admin/dashboard"){
    //         return pathName === "/admin/dashboard" || pathname === "/admin"
    //     }
    // }

    return(
        <aside className="flex w-64 flex-col justify-between border-r border-slate-200 bg-white p-6">
            <div>
                <div className="mb-8 flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-[#82A99E] flex items-center justify-center text-white">
                        <User className="h-6 w-6" />
                    </div>
                    <div>
                        <h1 className="text-sm font-bold leading-tight text-slate-900">DevDiary Admin</h1>
                        <p className="text-xs font-medium text-slate-400">admin@devdiary.com</p>
                    </div>
                </div>
                <nav className="space-y-1">
                    <Link href="/admin/settings/profile" className="flex items-center gap-3 rounded-xl bg-[#EEF2FF] px-4 py-3 text-sm font-semibold text-[#4F46E5]">
                        <User className="h-5 w-5" /> Profile
                    </Link>
                    <Link href="/admin/settings/site" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50">
                        <Settings className="h-5 w-5" /> Site Settings
                    </Link>
                    <Link href="/admin/settings/security" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50">
                        <Shield className="h-5 w-5" /> Security
                    </Link>
                    <Link href="/admin/settings/notifications" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50">
                        <Bell className="h-5 w-5" /> Notifications
                    </Link>
                    <Link href="/admin/settings/analytics" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50">
                        <BarChart className="h-5 w-5" /> Analytics
                    </Link>
                </nav>
            </div>
            <button className="flex items-center gap-3 border-t border-slate-100 pt-6 text-sm font-semibold text-slate-600 hover:text-slate-900 w-full text-left">
                <LogOut className="h-5 w-5" /> Logout
            </button>
        </aside>
    );
}