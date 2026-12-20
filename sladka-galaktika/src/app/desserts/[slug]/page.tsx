import { Suspense } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BusinessContactActions from "@/components/BusinessContactActions";
import { businessContact, hasBusinessContact } from "@/config/business";
import { desserts } from "@/data/desserts";

export function generateStaticParams() {
  return desserts.map((d) => ({ slug: d.slug }));
}

export default function DessertDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <>
      <div className="inner-nav">
        <Navbar />
      </div>
      <Suspense
        fallback={
          <main className="container product-page">
            <Link href="/desserts" className="back-link">
              ← Всички десерти
            </Link>
          </main>
        }
      >
        <DessertContent params={params} />
      </Suspense>
      <Footer />
    </>
  );
}

async function DessertContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const d = desserts.find((v) => v.slug === slug);
  if (!d) notFound();

  return (
      <main className="container product-page">
        <Link href="/desserts" className="back-link">
          ← Всички десерти
        </Link>
        <div className="product-detail">
          <div className="product-photo">
            {d.image ? (
              <Image
                src={d.image}
                alt={`Десерт ${d.name}`}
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
            {hasBusinessContact && (
              <div className="product-contact">
                {businessContact.phoneDisplay && businessContact.phoneE164 && (
                  <p className="product-phone">
                    <span>Телефон</span>
                    <a href={`tel:${businessContact.phoneE164}`}>
                      {businessContact.phoneDisplay}
                    </a>
                  </p>
                )}
                <BusinessContactActions className="product-contact-actions" />
              </div>
            )}
          </div>
        </div>
      </main>
  );
}
