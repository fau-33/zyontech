import { ClientTracker } from "@/components/ClientTracker";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LeadForm } from "@/components/LeadForm";
import { Navbar } from "@/components/Navbar";
import { Portfolio } from "@/components/Portfolio";
import { Process } from "@/components/Process";
import { Solutions } from "@/components/Solutions";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#080B12] text-[#F5F7FF]">
      <Navbar />

      <main>
        <Hero />
        <Solutions />
        <Process />
        <Portfolio />
        <ClientTracker />
        <LeadForm />
      </main>

      <Footer />
    </div>
  );
}
