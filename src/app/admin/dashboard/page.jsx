"use client";
import AdminSidebar from "@/components/dashboard/AdminSidebar";
import Dashboard from "@/components/dashboard/Dashboard";

export default function DashboardPage() {
    return (
        <div className="flex min-h-screen bg-read-more font-sans antialiased">
            <AdminSidebar/>
            <Dashboard/>
        </div>
    );
}