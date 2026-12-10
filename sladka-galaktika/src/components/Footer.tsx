import { cacheLife } from "next/cache";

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
        <small>© {year} · Десерти с внимание</small>
      </div>
    </footer>
  );
}
