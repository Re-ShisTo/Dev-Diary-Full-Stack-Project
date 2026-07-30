import Logo from "@/components/shared/logo";
import Link from "next/link";
import Button from "@/components/ui/Button";

export default function WebHeader({ variant }) {
  if (variant === "before") {
    return (
      <header className="border-b border-transparent h-[100]">
        <nav className="w-full px-10 flex justify-center h-full items-center">
          <Logo />
        </nav>
      </header>
    );
  }

  return (
    <header className="border-b border-gray-300 h-[100]">
      <nav className="w-full px-10 flex justify-between h-full items-center">
        <Logo />
        <ul className="flex gap-30 items-center text-xl">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/blogs">Blogs</Link>
          </li>
          <li>
            <Link href="/about">About</Link>
          </li>
        </ul>
        <div className="flex gap-5 items-center">
          <Link href="/login">Login</Link>
          <Button>
            <Link href="/register">Register</Link>
          </Button>
        </div>
      </nav>
    </header>
  );
}