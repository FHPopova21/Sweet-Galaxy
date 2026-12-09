import Link from "next/link";
import { cacheLife } from "next/cache";
import {
  ArrowUpRight,
  CalendarCheck2,
  CakeSlice,
  ClipboardCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductCarousel from "@/components/ProductCarousel";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function Home() {
  return (
    <>
      <div className="top-shell">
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
        <section id="about" className="about-section">
          <div className="container">
            <span className="eyebrow">✦ ЗА НАШИТЕ ПАРТНЬОРИ</span>
            <h2>Малко сладост за твоя бизнес</h2>
            <p>
              Приготвяме десерти по предварителна заявка за кафенета и
              заведения.
            </p>
            <div className="steps">
              <article>
                <CakeSlice />
                <strong>01 · Избери</strong>
                <span>
                  Разгледай десертите и избери предложения за твоето заведение.
                </span>
              </article>
              <article>
                <CalendarCheck2 />
                <strong>02 · Заяви</strong>
                <span>Изпрати желаните количества и дата за изпълнение.</span>
              </article>
              <article>
                <ClipboardCheck />
                <strong>03 · Потвърди</strong>
                <span>
                  След уточнение на наличния капацитет получаваш потвърждение.
                </span>
              </article>
            </div>
          </div>
        </section>
        <section id="partners" className="partners-section">
          <div className="container partners-inner">
            <div>
              <span className="eyebrow">✦ ЗА КАФЕНЕТА И РЕСТОРАНТИ</span>
              <h2>Нека направим деня по-сладък.</h2>
              <p>
                За количества, срокове и партньорски условия се свържи с нас.
                Всяка поръчка се потвърждава индивидуално.
              </p>
            </div>
            <a className="pill" href="tel:+359889526901">
              Обади се за запитване
            </a>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <span>Сладка Галактика ✦</span>
          <small>© {await getCurrentYear()} · Десерти с внимание</small>
        </div>
      </footer>
    </>
  );
}
