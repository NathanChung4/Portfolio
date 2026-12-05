import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import { Card } from "@/components/Card";
import { SectionHeader } from "@/components/SectionHeader";
import zachImage from "@/assets/images/zach.jpg";

type Article = {
  title: string;
  description: string;
  date: string; // ISO
  readTime: string;
  tag: string;
  href: string;
  image: StaticImageData;
  imageAlt: string;
};

const articles: Article[] = [
  {
    title:
      "How I ETAMed into the Texas A&M Computer Science Program WITHOUT the Auto Admit G.P.A.",
    description: "How I got into CS without the 3.75 GPA requirement.",
    date: "2025-07-01",
    readTime: "4 min read",
    tag: "School",
    href: "/articles/etam-guide",
    image: zachImage,
    imageAlt: "The Zachry Engineering Education Complex at Texas A&M",
  },
];

const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

export const ArticlesSection = () => {
  return (
    <main className="py-16 pt-28 lg:py-24 lg:pt-32">
      <div className="container">
        <SectionHeader
          subtitle="Articles"
          title="Writing"
          description="Notes on school, recruiting, and the things I build."
        />
        <div className="mt-10 md:mt-16 flex flex-col gap-8 max-w-4xl mx-auto">
          {articles.map((article) => (
            <Link
              key={article.href}
              href={article.href}
              className="group block rounded-3xl transition duration-200 hover:-translate-y-1 active:scale-[.99]"
            >
              <Card className="p-0 md:p-0 lg:p-0 group-hover:after:outline-emerald-300/40">
                <div className="grid md:grid-cols-[1.4fr_1fr]">
                  <div className="p-8 md:p-10">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/60">
                      <time dateTime={article.date}>{formatDate(article.date)}</time>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.tag}</span>
                    </div>
                    <h3 className="font-serif text-2xl md:text-3xl mt-4 leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-white/60 mt-4">{article.description}</p>
                    <span className="mt-6 inline-flex items-center gap-1.5 font-semibold">
                      Read article
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </span>
                  </div>
                  <div className="relative min-h-56 md:min-h-0">
                    <Image
                      src={article.image}
                      alt={article.imageAlt}
                      fill
                      sizes="(min-width: 768px) 40vw, 100vw"
                      className="object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
};
