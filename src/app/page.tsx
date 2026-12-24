import Hero from "@/components/Hero";
import CategoryChips from "@/components/CategoryChips";
import CakesSection from "@/components/CakesSection";
import JarCakesSection from "@/components/JarCakesSection";
import DryCakesSection from "@/components/DryCakesSection";
import CookieTinsSection from "@/components/CookieTinsSection";
import BrowniesSection from "@/components/BrowniesSection";
import ChocolateBouquetsSection from "@/components/ChocolateBouquetsSection";
import CustomHampersSection from "@/components/CustomHampersSection";
import CustomCakesSection from "@/components/CustomCakesSection";
import AboutSection from "@/components/AboutSection";
import HowToOrderSection from "@/components/HowToOrderSection";
import FooterSection from "@/components/FooterSection";

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryChips />
      <CakesSection />
      <JarCakesSection />
      <DryCakesSection />
      <CookieTinsSection />
      <BrowniesSection />
      <ChocolateBouquetsSection />
      <CustomHampersSection />
      <CustomCakesSection />
      <AboutSection />
      <HowToOrderSection />
      <FooterSection />
    </>
  );
}
