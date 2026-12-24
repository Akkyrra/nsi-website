import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatementSection from "@/components/StatementSection";
import ThreeColumnSection from "@/components/ThreeColumnSection";
import NewsMediaSection from "@/components/NewsMediaSection";
import { news } from "@/data/news";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <StatementSection />
      <ThreeColumnSection />
      <NewsMediaSection news={news} />
      <Footer />
    </main>
  );
}
