import UserPage from "@/components/user/UserPage";
import AdminSidebar from "@/components/dashboard/AdminSidebar";

export default function UsersPage() {
    return (
        <section className="flex min-h-screen bg-read-more font-sans antialiased text-slate-800">
            <AdminSidebar/>
            <UserPage/>
        </section>
    );
}