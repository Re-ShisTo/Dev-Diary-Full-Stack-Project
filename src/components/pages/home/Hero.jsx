import Button from "@/components/ui/button";
import { FaArrowRight } from "react-icons/fa";
import Image from "next/image";

export default function Hero() {
    return (
        <section className='flex items-center gap-5 py-10'>
            <div className="pr-5">
                <span className="rounded-lg bg-[#24ACEB1A] text-primary border-[#24ACEB1A] border py-2 px-4 text-[14px] font-bold">Full Stack Blog platform</span>
                <p className="font-black text-7xl pt-5">DEV DIARY</p>
                <p className="text-[#475569] text-3xl max-w-175 pt-5">
                    Share your development journey, document your
                    technical breakthroughs, and connect with a
                    community of expert builders.
                </p>
                <div className="flex items-center gap-4 pt-5">
                    <Button className="flex items-center gap-2 cursor-pointer"><span>Explore Blogs</span><FaArrowRight /></Button>
                    <Button variant="secondary" className="cursor-pointer">How it works</Button>
                </div>
            </div>

            <div className="relative w-170 h-130">
                <Image src={"/images/hero.svg"} className="object-fill" fill alt="hero" loading="eager"/>
            </div>
        </section>
    );
}