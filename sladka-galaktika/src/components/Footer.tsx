import { cacheLife } from "next/cache";
import Link from "next/link";
import { businessContact, hasBusinessContact } from "@/config/business";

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
          {hasBusinessContact && <Link href="/#contact">Контакти</Link>}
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
          ) : null}
        </div>
        <small>© {year} · Десерти с внимание</small>
      </div>
    </footer>
  );
}
