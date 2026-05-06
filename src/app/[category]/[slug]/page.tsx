import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import Header from "@/components/Header";
import { categories, getArticleBySlug } from "@/data/articles";

export async function generateStaticParams() {
  return categories.flatMap((cat) =>
    cat.articles.map((article) => ({ category: cat.slug, slug: article.slug }))
  );
}

export async function generateMetadata({ params }: { params: { category: string; slug: string } }) {
  const result = getArticleBySlug(params.category, params.slug);
  if (!result) return {};
  return { title: `${result.article.title} — Frelo Help Center` };
}

function renderContent(content: string) {
  return content.split("\n\n").map((block, i) => {
    if (block.startsWith("**") && block.endsWith("**") && !block.slice(2).includes("**")) {
      return (
        <h3 key={i} className="font-serif text-[#1B0D02] text-xl mt-6 mb-2" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
          {block.slice(2, -2)}
        </h3>
      );
    }

    if (block.includes("\n- ")) {
      const [heading, ...items] = block.split("\n");
      return (
        <div key={i}>
          {heading && <p className="font-sans text-[#1B0D02] text-[18px] leading-relaxed mb-2">{parseInline(heading)}</p>}
          <ul className="list-disc list-outside pl-5 space-y-1.5">
            {items.filter(l => l.startsWith("- ")).map((item, j) => (
              <li key={j} className="font-sans text-[rgba(27,13,2,0.8)] text-[18px] leading-relaxed">
                {parseInline(item.slice(2))}
              </li>
            ))}
          </ul>
        </div>
      );
    }

    const lines = block.split("\n");
    if (lines.every((l) => /^\d+\./.test(l.trim()))) {
      return (
        <ol key={i} className="list-decimal list-outside pl-5 space-y-1.5">
          {lines.map((line, j) => (
            <li key={j} className="font-sans text-[rgba(27,13,2,0.8)] text-[18px] leading-relaxed">
              {parseInline(line.replace(/^\d+\.\s*/, ""))}
            </li>
          ))}
        </ol>
      );
    }

    return (
      <p key={i} className="font-sans text-[rgba(27,13,2,0.8)] text-[18px] leading-relaxed">
        {parseInline(block)}
      </p>
    );
  });
}

function parseInline(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i} className="font-semibold text-[#1B0D02]">{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

export default function ArticlePage({ params }: { params: { category: string; slug: string } }) {
  const result = getArticleBySlug(params.category, params.slug);
  if (!result) notFound();

  const { article, category } = result;

  return (
    <div className="min-h-screen bg-[#FFFAF3]">
      <Header />

      <div className="max-w-2xl mx-auto px-5 py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-base mb-8">
          <Link href="/" className="text-[#B9923B] hover:underline">Help Center</Link>
          <span className="text-[rgba(27,13,2,0.3)]">/</span>
          <Link href={`/${category.slug}`} className="text-[#B9923B] hover:underline">{category.title}</Link>
          <span className="text-[rgba(27,13,2,0.3)]">/</span>
          <span className="text-[rgba(27,13,2,0.5)] truncate">{article.title}</span>
        </nav>

        {/* Article */}
        <article>
          <h1
            className="font-serif text-[#1B0D02] text-3xl sm:text-4xl mb-4 leading-tight"
            style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
          >
            {article.title}
          </h1>
          <p className="text-[rgba(27,13,2,0.5)] text-base mb-8 pb-8 border-b border-[rgba(185,146,59,0.15)]">
            {category.icon} {category.title}
          </p>

          <div className="space-y-4">
            {renderContent(article.content)}
          </div>
        </article>

        {/* Back link */}
        <div className="mt-10 pt-8 border-t border-[rgba(185,146,59,0.15)]">
          <Link
            href={`/${category.slug}`}
            className="inline-flex items-center gap-1.5 text-[#B9923B] text-sm font-semibold hover:underline"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to {category.title}
          </Link>
        </div>

        {/* Contact */}
        <div className="mt-8 bg-[#1B0D02] rounded-2xl p-8 text-center">
          <p className="font-serif text-[#E5D5BF] text-xl mb-1.5" style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}>
            Was this helpful?
          </p>
          <p className="text-white text-[18px] mb-5 opacity-80">
            If you still have questions, our team is here for you.
          </p>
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
