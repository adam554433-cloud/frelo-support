import Link from "next/link";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import { categories } from "@/data/articles";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FFFAF3]">
      <Header />

      {/* Hero */}
      <section className="bg-[#1B0D02] px-5 pt-16 pb-14 text-center">
        <p className="fp-eyebrow mb-4">Help Center</p>
        <h1
          className="font-serif text-[#E5D5BF] mb-5 text-5xl sm:text-6xl"
          style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1', lineHeight: 1.15 }}
        >
          How can we{" "}
          <span
            style={{
              background: "linear-gradient(160deg, #FFF79A 0%, #B9923B 55%, #9F7925 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              paddingBottom: "0.15em",
              display: "inline-block",
            }}
          >help?</span>
        </h1>
        <p className="text-white font-sans text-xl mb-8 max-w-md mx-auto opacity-80">
          Search our help articles or browse by topic below.
        </p>
        <SearchBar />
      </section>

      {/* Categories */}
      <section className="max-w-4xl mx-auto px-5 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/${cat.slug}`}
              className="group bg-white border border-[rgba(185,146,59,0.2)] rounded-2xl p-6 hover:border-[#B9923B] hover:shadow-md transition-all"
            >
              <div className="text-3xl mb-3">{cat.icon}</div>
              <h2
                className="font-serif text-[#1B0D02] text-xl mb-1.5 group-hover:text-[#B9923B] transition-colors"
                style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
              >
                {cat.title}
              </h2>
              <p className="text-[rgba(27,13,2,0.55)] font-sans text-lg leading-relaxed mb-3">
                {cat.description}
              </p>
              <span className="text-sm font-semibold text-[#B9923B] uppercase tracking-wider">
                {cat.articles.length} articles →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Contact Banner */}
      <section className="bg-[#1B0D02] mx-5 mb-14 rounded-2xl px-8 py-10 max-w-4xl lg:mx-auto text-center">
        <p className="font-serif text-[#E5D5BF] text-2xl mb-2" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
          Can't find what you need?
        </p>
        <p className="text-white font-sans text-lg mb-6 opacity-80">
          Our team responds within 1 business day.
        </p>
        <a href="https://tryfrelo.com/pages/contact" className="fp-cta inline-flex">
          Contact Us
        </a>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 text-[rgba(27,13,2,0.35)] text-sm font-sans border-t border-[rgba(185,146,59,0.15)]">
        © {new Date().getFullYear()} Frelo · <a href="https://tryfrelo.com" className="hover:text-[#B9923B] transition-colors">tryfrelo.com</a>
      </footer>
    </div>
  );
}
