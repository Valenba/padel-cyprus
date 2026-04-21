import Navbar from "@/app/_components/Navbar";
import Hero from "@/app/_components/Hero";
import Why from "@/app/_components/Why";
import Services from "@/app/_components/Services";
import ContactForm from "@/app/_components/ContactForm";
import Footer from "@/app/_components/Footer";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <>
      <Navbar locale={locale} />
      <main className="pt-16">
        <Hero />
        <Why />
        <Services />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
