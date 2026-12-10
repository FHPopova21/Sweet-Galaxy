import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductCarousel from "@/components/ProductCarousel";
import HowItWorksSection from "@/components/HowItWorksSection";
import Footer from "@/components/Footer";
import BusinessContactActions from "@/components/BusinessContactActions";
import { businessContact } from "@/config/business";

export default function Home() {
  return (
    <>
      <div id="home" className="top-shell">
        <Navbar />
        <Hero />
      </div>
      <main>
        <section className="desserts-section" id="desserts">
          <div className="container">
            <h2>Открий своята сладка планета</h2>
            <p className="section-sub">
              Всяка чашка крие своя собствена галактика от вкусове.
            </p>
            <ProductCarousel />
            <Link href="/desserts" className="catalog-link">
              Виж всички 17 десерта <ArrowUpRight size={19} />
            </Link>
          </div>
        </section>
        <HowItWorksSection />
        <section id="contact" className="contact-section">
          <div className="container contact-inner">
            <div className="contact-copy">
              <span className="eyebrow">✦ ЗА КАФЕНЕТА И РЕСТОРАНТИ</span>
              <h2>Хайде да създадем нещо сладко заедно!</h2>
              <p>
                Имаш кафене, ресторант или заведение? Свържи се с нас, за да
                обсъдим десертите, количествата и условията за съвместна работа.
              </p>
            </div>
            <div className="contact-info">
              {businessContact.phoneDisplay && businessContact.phoneE164 ? (
                <p className="contact-phone">
                  <span>Телефон</span>
                  <a href={`tel:${businessContact.phoneE164}`}>
                    {businessContact.phoneDisplay}
                  </a>
                </p>
              ) : (
                <p className="contact-unavailable">
                  Телефонният номер ще бъде публикуван след потвърждение.
                </p>
              )}
              <BusinessContactActions className="contact-section-actions" />
              {!businessContact.viberChatUrl && (
                <p className="contact-viber-note">
                  Viber контактът ще бъде добавен след потвърждение на бизнес
                  профила.
                </p>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
