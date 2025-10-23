import HeroSection from "@/components/landing/HeroSection";
import Navbar from "@/components/landing/Navbar";
import TestimonialSection from "@/components/landing/TestimonialSection";
import Trusted from "@/components/landing/Trusted";
import Why from "@/components/landing/Why";

export default function Home() {
  return (
    <div>
      <Navbar/>
      <HeroSection/>
      <Trusted/>
      <Why/>
      <TestimonialSection/>
    </div>
  );
}
