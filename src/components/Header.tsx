import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-[#1B0D02] border-b border-[rgba(185,146,59,0.2)]">
      <div className="max-w-4xl mx-auto px-5 py-4 flex items-center justify-between relative">
        <Link href="/">
          <div
            role="img"
            aria-label="Frelo"
            style={{
              width: 80,
              height: 28,
              flexShrink: 0,
              backgroundImage: "url('/frelo-logo-gold.png')",
              backgroundSize: "171px auto",
              backgroundPosition: "-46px -37px",
              backgroundRepeat: "no-repeat",
            }}
          />
        </Link>

<a
          href="https://tryfrelo.com"
          target="_blank"
          rel="noopener noreferrer"
          className="fp-cta !py-2.5 !px-6 !text-base"
        >
          Shop Frelo
        </a>
      </div>
    </header>
  );
}
