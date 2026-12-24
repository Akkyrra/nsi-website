import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NewsletterForm from "@/components/NewsletterForm";
import {
  Hero,
  NewsStrip,
  ReportsGrid,
  MediaThemes,
  CtaBand,
  parseDate,
} from "@/components/home/HomeRedesign";
import { reports } from "@/data/reports";
import { news } from "@/data/news";

export default function Home() {
  const featured = [...reports].sort((a, b) => parseDate(b.date) - parseDate(a.date))[0];
  return (
    <main>
      <Navbar />
      <Hero featured={featured} />
      <NewsStrip news={news} />
      <ReportsGrid reports={reports} />
      <MediaThemes />
      <CtaBand NewsletterSlot={<NewsletterForm variant="dark" />} />
      <Footer />
    </main>
  );
}
