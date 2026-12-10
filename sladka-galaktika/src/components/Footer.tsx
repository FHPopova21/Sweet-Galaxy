import { cacheLife } from "next/cache";
import Link from "next/link";
import { businessContact } from "@/config/business";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>Сладка Галактика ✦</span>
        <div className="footer-contact">
          <Link href="/#contact">Контакти</Link>
          {businessContact.phoneDisplay && businessContact.phoneE164 && (
            <a href={`tel:${businessContact.phoneE164}`}>
              {businessContact.phoneDisplay}
            </a>
          )}
          {businessContact.viberChatUrl ? (
            <a
              href={businessContact.viberChatUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Viber
            </a>
          ) : (
            <span>Viber контактът предстои да бъде потвърден</span>
          )}
        </div>
        <small>© {year} · Десерти с внимание</small>
      </div>
    </footer>
  );
}
