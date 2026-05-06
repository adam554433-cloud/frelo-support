import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import Header from "@/components/Header";
import { categories, getCategoryBySlug } from "@/data/articles";

export async function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: { category: string } }) {
  const cat = getCategoryBySlug(params.category);
  if (!cat) return {};
  return { title: `${cat.title} — Frelo Help Center` };
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  const cat = getCategoryBySlug(params.category);
  if (!cat) notFound();

  return (
    <div className="min-h-screen bg-[#FFFAF3]">
      <Header />

      <div className="max-w-3xl mx-auto px-5 py-10">
        {/* Breadcrumb */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-[#B9923B] text-sm font-semibold hover:underline mb-8"
        >
          <ChevronLeft className="w-4 h-4" />
          All Topics
        </Link>

        {/* Category header */}
        <div className="mb-8">
          <div className="text-4xl mb-3">{cat.icon}</div>
          <h1
            className="font-serif text-[#1B0D02] text-4xl mb-2"
            style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
          >
            {cat.title}
          </h1>
          <p className="text-[rgba(27,13,2,0.55)] font-sans text-xl">{cat.description}</p>
        </div>

        {/* Articles list */}
        <div className="divide-y divide-[rgba(185,146,59,0.15)]">
          {cat.articles.map((article) => (
            <Link
              key={article.slug}
              href={`/${cat.slug}/${article.slug}`}
              className="group flex items-center justify-between py-4 hover:text-[#B9923B] transition-colors"
            >
              <div>
                <p className="font-semibold text-[#1B0D02] text-[28px] leading-snug group-hover:text-[#B9923B] transition-colors">
                  {article.title}
                </p>
                <p className="text-[18px] text-[rgba(27,13,2,0.5)] mt-1">{article.excerpt}</p>
              </div>
              <ChevronLeft className="w-5 h-5 rotate-180 text-[rgba(185,146,59,0.4)] group-hover:text-[#B9923B] flex-shrink-0 ml-4 transition-colors" />
            </Link>
          ))}
        </div>

        {/* Contact */}
        <div className="mt-12 bg-[#1B0D02] rounded-2xl p-8 text-center">
          <p className="font-serif text-[#E5D5BF] text-xl mb-2" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
            Still have questions?
          </p>
          <p className="text-white text-[18px] mb-5 opacity-80">We're here to help — reply within 1 business day.</p>
          <a href="https://tryfrelo.com/pages/contact" className="fp-cta inline-flex !text-base !py-2.5 !px-6">
            Contact Us
          </a>
        </div>
      </div>

      <footer className="text-center py-8 text-[rgba(27,13,2,0.35)] text-sm font-sans border-t border-[rgba(185,146,59,0.15)]">
        © {new Date().getFullYear()} Frelo · <a href="https://tryfrelo.com" className="hover:text-[#B9923B] transition-colors">tryfrelo.com</a>
      </footer>
    </div>
  );
}
