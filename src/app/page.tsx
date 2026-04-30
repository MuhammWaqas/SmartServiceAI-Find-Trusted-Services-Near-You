import HeroSection from "@/components/home/HeroSection";
import PopularServices from "@/components/home/PopularServices";
import AboutSection from "@/components/home/AboutSection";
import FactSection from "@/components/home/FactSection";
import FeatureService from "@/components/home/FeatureService";
import Testimonial from "@/components/home/Testimonial";
import Team from "@/components/home/Team";

export default function Home() {
  return (
    <div className="container-xxl bg-white p-0">



      <div className="container-xxl position-relative p-0">
        <HeroSection />
      </div>
      {/* <FeatureService /> */}
      <AboutSection />
      <FactSection />
      <PopularServices />
      <Testimonial />
      <Team />


    </div>
  );
}
