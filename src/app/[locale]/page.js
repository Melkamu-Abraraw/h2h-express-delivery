import { setRequestLocale } from "next-intl/server";
import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import ServicesGrid from "@/components/ServicesGrid";
import Testimonialssection from "@/components/Testimonialssection";
import Footer from "@/components/Footer";
import CoverageArea from "@/components/CoverageArea";
import TrustedPartners from "@/components/TrustedPartners";
import FaqSection from "@/components/Faq";
import WhyChooseUs from "@/components/WhyChooseUs";

// Pass lang as a prop from your i18n setup
export default async function Home({ params }) {
  const { locale } = await params;
  setRequestLocale(locale); // required for static rendering with next-intl

  return (
    <div>
      <Hero />
      <TrustedPartners />
      <ServicesGrid />
      <ServicesSection />
      <Testimonialssection />
      <WhyChooseUs />
      <CoverageArea />
      <FaqSection />
    </div>
  );
}
