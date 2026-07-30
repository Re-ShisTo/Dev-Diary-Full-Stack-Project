"use client";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import Dashboard from "@/components/dashboard/Dashboard";

export default function DashboardPage() {

    return (
        <div className="flex min-h-screen bg-read-more font-sans antialiased">
            <DashboardSidebar/>
            <Dashboard/>
        </div>
    );
}
