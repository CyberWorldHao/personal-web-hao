import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutStats from "@/components/AboutStats";
import ContactCard from "@/components/ContactCard";
import ShareSection from "@/components/ShareSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AboutStats />
        <ContactCard />
        <ShareSection />
      </main>
      <Footer />
    </>
  );
}
