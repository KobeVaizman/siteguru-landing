import React from "react";
import Layout from "../components/Layout";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Features from "../components/Features";
import LogosMarquee from "../components/LogosMarquee";
import HowItWorks from "../components/HowItWorks";
import CtaSection from "../components/CtaSection";
import Testimonials from "../components/Testimonials";
import PortfolioSection from "../components/Portfolio";
import Pricing from "../components/Pricing";
import Faq from "../components/Faq";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <Layout>
      <Header />

      <main id="top">
        {/* Hero */}
        <section id="hero">
          <Hero />
        </section>

        {/* Features */}
        <section id="features">
          <Features />
        </section>

        {/* Logos – pauses on hover; runs only when visible; seamless loop */}
        <section id="logos">
          <LogosMarquee
            title="חברות ועסקים מובילים שבחרו ב־Site Guru"
            subtitle="הצטרפו לרשת הלקוחות המרוצים שלנו"
            speedSeconds={66}      // slower (half of 33)
            speedMobile={52}       // slower (half of 26)
            logoHeight={100}
            logoHeightMobile={72}
            gapPx={56}
          />
        </section>

        {/* How it works */}
        <section id="how">
          <HowItWorks />
        </section>

        {/* CTA */}
        <CtaSection />

        {/* Testimonials */}
        <section id="yt">
          <Testimonials />
        </section>

        {/* Portfolio */}
        <section id="portfolio">
          <PortfolioSection />
        </section>

        {/* Pricing */}
        <section id="price">
          <Pricing />
        </section>

        {/* FAQ */}
        <section id="faq">
          <Faq />
        </section>

        {/* Contact */}
        <section id="contact">
          <ContactForm />
        </section>
      </main>

      <Footer />

      {/* Floating CTA */}
      <div className="floating-cta">
        <a
          href="#contact"
          className="inline-flex items-center gap-3 px-6 py-4 gradient-bg text-white rounded-full font-600 shadow-2xl hover:opacity-90 transition-all duration-300"
        >
          <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
          יש לכם שאלה? דברו איתנו
        </a>
      </div>
    </Layout>
  );
}