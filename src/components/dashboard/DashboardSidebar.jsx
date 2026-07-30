import React from "react";
import Link from "next/link";
import {
    LayoutDashboard,
    FileText,
    PlusCircle,
    FolderKanban,
    Users,
    Settings,
} from "lucide-react";

const SIDEBAR_ITEMS = [
    { label: "Dashboard", href: "#", icon: LayoutDashboard, active: true },
    { label: "Posts", href: "#", icon: FileText },
    { label: "Create Post", href: "#", icon: PlusCircle },
    { label: "Categories", href: "#", icon: FolderKanban },
    { label: "Users", href: "#", icon: Users },
];

export default function DashboardSidebar() {
    return (
        <section>
            {/* LEFT SIDEBAR */}
            <aside className="flex w-64 flex-col justify-between border-r border-gray-100 bg-white p-6">
                <div>
                    {/* Logo */}
                    <div className="mb-10 flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
                            <span className="font-mono text-xl font-bold">&gt;_</span>
                        </div>
                        <span className="text-xl font-bold text-slate-900">DevDiary</span>
                    </div>

                    {/* Navigation */}
                    <nav className="space-y-1.5">
                        {SIDEBAR_ITEMS.map((item) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                                        item.active
                                            ? "bg-[#EBF7FC] text-primary"
                                            : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                                    }`}
                                >
                                    <Icon className="h-5 w-5 text-slate-600" />
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                {/* Bottom Settings Link */}
                <div className="border-t border-gray-100 pt-6">
                    <Link
                        href="#"
                        className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                    >
                        <Settings className="h-5 w-5 text-slate-600" />
                        Settings
                    </Link>
                </div>
            </aside>
        </section>
    );
}