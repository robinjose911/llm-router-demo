import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Playground } from "@/components/Playground";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <main id="top" className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Playground />
      <Footer />
    </main>
  );
}
