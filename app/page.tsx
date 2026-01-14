import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import PageContainer from "@/components/PageContainer";

export default function Home() {
  return (
    <main className="min-h-screen bg-dark-900">
      <PageContainer />
      <Footer />
    </main>
  );
}
