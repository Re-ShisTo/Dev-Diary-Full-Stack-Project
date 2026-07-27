import Hero from "@/components/pages/home/Hero";
import Articles from "@/components/pages/home/Articles";
import Newsletter from "@/components/pages/home/Newsletter";
import Footer from "@/components/pages/home/Footer";

export default function HomePage() {
  return (
      <div className="">
          <Hero/>
          <Articles/>
          <Newsletter/>
          <Footer/>
      </div>
  );
}