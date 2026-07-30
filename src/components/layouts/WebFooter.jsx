import Logo from "@/components/shared/logo";

export default function WebFooter({ variant }) {
  if (variant === "before") {
    return (
      <footer className="flex items-center justify-center bg-secondary px-7 py-6 border-t border-border mt-12">
        <p className="text-sm text-subtitile">© 2026 DevDiary. All rights reserved.</p>
      </footer>
    );
  }

  return (
    <footer className="flex items-center justify-between bg-secondary px-7 py-10 border-t border-border mt-20">
      <Logo />
      <p>© 2026 DevDiary. All rights reserved.</p>
    </footer>
  );
}