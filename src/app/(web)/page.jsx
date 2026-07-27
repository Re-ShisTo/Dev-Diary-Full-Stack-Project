import Hero from "@/components/pages/home/Hero";
import Articles from "@/components/pages/home/Articles";
import Newsletter from "@/components/pages/home/Newsletter";

export default function HomePage() {
  return (
      <div className="">
          <Hero/>
          <Articles/>
          <Newsletter/>
      </div>
  );
}