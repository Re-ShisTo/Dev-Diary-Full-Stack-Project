import Logo from "@/components/shared/logo";

export default function WebFooter() {
    return (
        <footer className="flex items-center justify-between bg-secondary px-7 py-10 border-t border-[#E2E8F0] mt-20">
            <Logo/>
            <p>© 2026 DevDiary. All rights reserved.</p>
        </footer>
    );
}