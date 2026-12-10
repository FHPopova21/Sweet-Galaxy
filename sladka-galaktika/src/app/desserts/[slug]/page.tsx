import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { desserts } from "@/data/desserts";

export function generateStaticParams() {
  return desserts.map((d) => ({ slug: d.slug }));
}

export default async function DessertDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const d = desserts.find((v) => v.slug === slug);
  if (!d) notFound();

  return (
    <>
      <div className="inner-nav">
        <Navbar />
      </div>
      <main className="container product-page">
        <Link href="/desserts" className="back-link">
          ← Всички десерти
        </Link>
        <div className="product-detail">
          <div className="product-photo">
            {d.image ? (
              <Image
                src={d.image}
                alt={d.name}
                fill
                sizes="(max-width: 800px) 90vw, 560px"
                style={{ objectFit: "contain" }}
              />
            ) : (
              <span>✦</span>
            )}
          </div>
          <div>
            <span className="eyebrow">✦ {d.category.toUpperCase()}</span>
            <h1>{d.name}</h1>
            {d.description && <p>{d.description}</p>}
            <h2>Съставки</h2>
            {d.ingredients ? (
              <p>{d.ingredients.join(", ")}.</p>
            ) : (
              <p>Информацията за съставките предстои да бъде потвърдена.</p>
            )}
            <p className="note">
              Алергените и възможните следи от алергени се уточняват с
              производителя.
            </p>
            <a className="pill" href="tel:+359889526901">
              Направи запитване
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
