import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Karsılama from "@/components/Karsılama";
import OneCikanKategoriler from "@/components/OneCikanKategoriler";
import OpsiyonelSection from "@/components/OpsiyonelSection";
import DailyBakedGoods from "@/components/DailyBakedGoods";
import SosyalMedya from "@/components/SosyalMedya";
import FlexAnimasyon from "@/components/FlexAnimasyon";
import MusteriYorumlari from "@/components/MusteriYorumlari";
import Footer from "@/components/Footer";

export default function AnaSayfa() {
  return (
    <>
      <Navbar />
      <Hero />
      <Karsılama />
      <OpsiyonelSection />
      <OneCikanKategoriler />
      <DailyBakedGoods />
      <SosyalMedya />
      <FlexAnimasyon />
      <MusteriYorumlari />
      <Footer />
    </>
  );
}
