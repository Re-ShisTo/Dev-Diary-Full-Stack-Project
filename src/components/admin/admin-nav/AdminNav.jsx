import React, {useState} from "react";
import {
    Search,
    LogOut,
} from "lucide-react";
import Link from "next/link";
import {FaHome} from "react-icons/fa";
import {MdArticle} from "react-icons/md";
import {IoDocumentText} from "react-icons/io5";

export default function AdminNav({ variant }) {
    const [search, setSearch] = useState("");
    if(variant === "common"){
        return(
            <header className="flex h-20 items-center justify-between border-b border-gray-100 bg-white px-8">
                {/* Search Bar */}
                <div className="relative w-96">
                    <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search for posts or users..."
                        className="w-full rounded-full bg-slate-50 py-2.5 pl-10 pr-4 text-sm  placeholder-slate-400 border outline-none focus:border-primary"
                    />
                </div>

                <ul className="flex gap-20 items-center text-[16px]">
                    <li className="flex gap-2 items-center">
                        <FaHome />
                        <Link href="/">Home</Link>
                    </li>
                    <li className="flex gap-2 items-center">
                        <MdArticle />
                        <Link href="/blogs">Blogs</Link>
                    </li>
                    <li className="flex gap-2 items-center">
                        <IoDocumentText />
                        <Link href="/about">About</Link>
                    </li>
                </ul>

                {/* User Profile & Logout */}
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-3">
                        <img
                            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                            alt="Alex Rivera"
                            className="h-10 w-10 rounded-full object-cover"
                        />
                        <div className="leading-tight">
                            <p className="text-sm font-bold text-slate-900">Alex Rivera</p>
                            <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                                SUPER ADMIN
                            </p>
                        </div>
                    </div>

                    <div className="h-8 w-px bg-gray-200" />

                    <button className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900">
                        <LogOut className="h-4 w-4" />
                        Logout
                    </button>
                </div>
            </header>
        );
    }else if (variant === "noSearch"){
        return(
            <header className="flex h-20 items-center justify-between border-b border-gray-100 bg-white px-8">
                <ul className="flex gap-20 items-center text-[16px]">
                    <li className="flex gap-2 items-center">
                        <FaHome />
                        <Link href="/">Home</Link>
                    </li>
                    <li className="flex gap-2 items-center">
                        <MdArticle />
                        <Link href="/blogs">Blogs</Link>
                    </li>
                    <li className="flex gap-2 items-center">
                        <IoDocumentText />
                        <Link href="/about">About</Link>
                    </li>
                </ul>
                {/* User Profile & Logout */}
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-3">
                        <img
                            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                            alt="Alex Rivera"
                            className="h-10 w-10 rounded-full object-cover"
                        />
                        <div className="leading-tight">
                            <p className="text-sm font-bold text-slate-900">Alex Rivera</p>
                            <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                                SUPER ADMIN
                            </p>
                        </div>
                    </div>

                    <div className="h-8 w-px bg-gray-200" />

                    <button className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900">
                        <LogOut className="h-4 w-4" />
                        Logout
                    </button>
                </div>
            </header>
        );
    }
}