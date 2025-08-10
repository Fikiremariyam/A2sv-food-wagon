import Image from "next/image";
import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import FeaturedMeals from "@/components/featured-meals"
import Footer from "@/components/footer"

export default function Home() {
  return (
        <div className="min-h-screen">
      <Header />
      <HeroSection />
      <FeaturedMeals />
      <Footer />
    </div>
  );
}
