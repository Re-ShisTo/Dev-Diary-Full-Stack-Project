import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import Link from "next/link";


export default function LoginForm(){
    return (
        <div className="flex flex-col gap-4 justify-center items-center border border-border rounded-lg max-w-120 mx-auto mt-15 p-8">
            <h1 className="text-3xl font-bold">Welcome Back</h1>
            <p className="text-[16px] text-subtitile text-center">Login to manage your blogs and connect with the community</p>
            <form className="flex flex-col gap-4 w-full mt-10">
                <Input type="email" label="Email" placeHolder="dev@example.com" className="h-13 border bg-read-more border-border rounded-lg p-2"/>
                <Input type="password" label="Password" placeHolder="Enter your password" fp="Forgot Password?" className="h-13 border bg-read-more border-border rounded-lg p-2"/>
                <Button type="submit" variant="sign" className="py-3">Login</Button>
            </form>

            <div className="flex items-center gap-4 w-full mt-4">
                <hr className="flex-1 h-px bg-border" />
                <span className="text-sm text-subtitile uppercase font-semibold">Or continue with</span>
                <hr className="flex-1 h-px bg-border" />
            </div>

            <div className="flex gap-4 w-full mt-2">
                <Button type="button" variant="secondary" className="flex-1 flex items-center justify-center gap-3 border border-border bg-white font-medium text-subtitile py-3 rounded-lg">
                    <FaGithub className="text-xl"/>
                    GitHub
                </Button>
                <Button type="button" variant="secondary" className="flex-1 flex items-center justify-center gap-3 border border-border bg-white font-medium text-subtitile py-3 rounded-lg">
                    <FcGoogle className="text-xl"/>
                    Google
                </Button>
            </div>

            <p className="text-sm text-subtitile mt-4">Don't have an account? <Link href="/register" className="text-[#1D4ED8] font-medium">Sign up</Link></p>
        </div>
    );
}