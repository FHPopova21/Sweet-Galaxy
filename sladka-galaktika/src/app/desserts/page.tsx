import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { desserts } from "@/data/desserts";

export default function DessertsPage() {
  return (
    <>
      <div className="inner-nav">
        <Navbar />
      </div>
      <main className="catalog-page container">
        <span className="eyebrow">✦ КАТАЛОГ</span>
        <h1>Нашите десерти</h1>
        <p>
          Разгледай всички предложения на Сладка Галактика. За информация се
          свържи директно с нас.
        </p>
        {(
          [
            "Десерти в чашка",
            "Домашни класики",
            "Нови предложения",
          ] as const
        ).map((cat) => (
          <section key={cat} className="catalog-section">
            <h2>{cat}</h2>
            <div className="dessert-grid">
              {desserts
                .filter((d) => d.category === cat)
                .map((d) => (
                  <Link
                    className="dessert-card"
                    key={d.slug}
                    href={`/desserts/${d.slug}`}
                  >
                    <div className="dessert-card-image">
                      {d.image ? (
                        <Image
                          src={d.image}
                          alt={`Десерт ${d.name}`}
                          fill
                          sizes="(max-width: 600px) calc(100vw - 58px), (max-width: 760px) calc(50vw - 48px), (max-width: 900px) calc(44.6vw - 30px), (max-width: 1300px) calc(29.75vw - 41px), 390px"
                          style={{ objectFit: "contain" }}
                        />
                      ) : (
                        <div className="dessert-card-placeholder">
                          <span className="dessert-card-placeholder-icon" aria-hidden="true">
                            ✦
                          </span>
                          <span>Снимка скоро</span>
                        </div>
                      )}
                    </div>
                    <div className="dessert-card-content">
                      <div className="dessert-card-title">
                        <h3>{d.name}</h3>
                        {d.new && <span className="dessert-card-badge">Ново</span>}
                      </div>
                      <p className="dessert-card-description">{d.description}</p>
                      <span className="dessert-card-cta">
                        Разгледай десерта <span aria-hidden="true">→</span>
                      </span>
                    </div>
                  </Link>
                ))}
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
