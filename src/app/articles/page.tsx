import type { Metadata } from "next";
import { Header } from "@/sections/Header";
import { ArticlesSection } from "@/sections/Articles";
import { Footer } from "@/sections/Footer";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes on school, recruiting, and the things I build.",
  alternates: { canonical: "/articles" },
};

export default function ArticlesPage() {
  return (
    <div>
      <Header />
      <ArticlesSection />
      <Footer />
    </div>
  );
}
