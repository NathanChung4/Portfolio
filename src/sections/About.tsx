"use client";
import { SectionHeader } from "@/components/SectionHeader";
import { Card } from "@/components/Card";
import atomicHabitsBook from "@/assets/images/atomicHabits.jpg";
import mereBook from "@/assets/images/mereChristianity.jpg";
import toolsBook from "@/assets/images/tools.jpg";
import Image from "next/image";
import JavascriptIcon from "@/assets/icons/square-js.svg";
import ReactIcon from "@/assets/icons/react.svg";
import pythonIcon from "@/assets/icons/python-gradient.svg";
import cPlusPlusIcon from "@/assets/icons/cPlusPlus-gradient.svg";
import javaIcon from "@/assets/icons/java-gradient.svg";
import gitIcon from "@/assets/icons/git-gradient.svg";
import cSharpIcon from "@/assets/icons/cSharp-gradient.svg";
import typeScriptIcon from "@/assets/icons/typescript-gradient.svg";
import nextjsIcon from "@/assets/icons/nextjs.svg";
import fastApiIcon from "@/assets/icons/fastapi.svg";
import dockerIcon from "@/assets/icons/docker.svg";
import postgresIcon from "@/assets/icons/postgresql.svg";
import scikitLearnIcon from "@/assets/icons/scikitlearn.svg";
import githubActionsIcon from "@/assets/icons/githubactions.svg";
import tailwindIcon from "@/assets/icons/tailwindcss.svg";
import Keller from "@/assets/images/mapOne.png";
import smileImage from "@/assets/images/smile.png";
import { CardHeader } from "@/components/CardHeader";
import { useState } from "react";

type Tool = { title: string; icon?: React.ElementType };

// Roughly strongest first.
const toolbox: Tool[] = [
  { title: "Python", icon: pythonIcon },
  { title: "C++", icon: cPlusPlusIcon },
  { title: "Go" },
  { title: "TypeScript", icon: typeScriptIcon },
  { title: "FastAPI", icon: fastApiIcon },
  { title: "PostgreSQL", icon: postgresIcon },
  { title: "Docker", icon: dockerIcon },
  { title: "React", icon: ReactIcon },
  { title: "Next.js", icon: nextjsIcon },
  { title: "scikit-learn", icon: scikitLearnIcon },
  { title: "GitHub Actions", icon: githubActionsIcon },
  { title: "Git", icon: gitIcon },
  { title: "Prometheus / Grafana" },
  { title: "JavaScript", icon: JavascriptIcon },
  { title: "TailwindCSS", icon: tailwindIcon },
  { title: "Java", icon: javaIcon },
  { title: "C#", icon: cSharpIcon },
];

const books = [
  { title: "Mere Christianity", author: "C.S. Lewis", image: mereBook },
  { title: "Atomic Habits", author: "James Clear", image: atomicHabitsBook },
  { title: "Tools of Titans", author: "Tim Ferriss", image: toolsBook },
];

// Edit these whenever they change; the date tells visitors how fresh they are.
const NOW_UPDATED = "Dec 2026";
const now = [
  "Junior in Computer Science at Texas A&M",
  "Working on my next Apache Arrow contribution",
  "Learning game theory by building poker solvers",
  "Leading a freshman small group with AAIV",
];

const hobbies = [
  "🏀 Basketball",
  "🍳 Cooking",
  "🥾 Hiking",
  "🎮 Gaming",
  "🎵 Music",
  "🏋️ Fitness",
  "📚 Reading",
  "🎣 Fishing",
];

export const AboutSection = () => {
  const [currentBookIndex, setCurrentBookIndex] = useState(0);
  const nextBook = () => setCurrentBookIndex((prev) => (prev + 1) % books.length);
  const prevBook = () => setCurrentBookIndex((prev) => (prev - 1 + books.length) % books.length);

  return (
    <section id="about" className="py-20 lg:py-28">
      <div className="container">
        <SectionHeader
          title="A Bit About Me"
          subtitle="About"
          description="I grew up in Keller, Texas, and I'm studying Computer Science at Texas A&M. I spent most of 2026 as a software engineer intern at AMD in Austin. Outside of code, I'm usually playing basketball, cooking, or reading."
        />
        <div className="mt-20 flex flex-col gap-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-5 lg:grid-cols-3">
            <Card className="min-h-[320px] md:col-span-2 lg:col-span-1 pb-8">
              <CardHeader
                title="My Reads"
                className="pt-0 -mb-2 -mt-3.5 items-center md:items-start"
              />
              <div className="relative flex-1 flex flex-col items-center justify-center mt-4">
                <div className="relative flex items-center justify-center gap-4">
                  <button
                    onClick={prevBook}
                    className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors border border-white/20"
                    aria-label="Previous book"
                  >
                    <span className="text-white text-xl font-bold">←</span>
                  </button>
                  <div className="w-32 h-40 relative flex items-center justify-center">
                    <Image
                      src={books[currentBookIndex].image}
                      alt={`${books[currentBookIndex].title} book cover`}
                      className="rounded-2xl shadow-lg max-w-full max-h-full object-contain"
                    />
                  </div>
                  <button
                    onClick={nextBook}
                    className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors border border-white/20"
                    aria-label="Next book"
                  >
                    <span className="text-white text-xl font-bold">→</span>
                  </button>
                </div>
                <div className="mt-2 text-center">
                  <h4 className="font-medium text-sm text-white/90">
                    {books[currentBookIndex].title}
                  </h4>
                  <p className="text-xs text-white/60 mt-1">by {books[currentBookIndex].author}</p>
                </div>
                <div className="flex gap-2 mt-2">
                  {books.map((book, index) => (
                    <button
                      key={book.title}
                      onClick={() => setCurrentBookIndex(index)}
                      className={`relative w-3 h-3 rounded-full transition-colors after:absolute after:-inset-1.5 after:content-[''] ${
                        index === currentBookIndex ? "bg-white" : "bg-white/30 hover:bg-white/50"
                      }`}
                      aria-label={`Show ${book.title}`}
                    />
                  ))}
                </div>
              </div>
            </Card>

            <Card className="md:col-span-3 lg:col-span-2 pb-8 md:pb-10">
              <CardHeader
                title="My Toolbox"
                description="The languages, frameworks, and tools I reach for most."
                className="md:py-0"
              />
              <ul className="mt-6 flex flex-wrap gap-2.5 lg:-mx-6">
                {toolbox.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <li
                      key={tool.title}
                      className="inline-flex items-center gap-2 py-1.5 px-3 border border-white/10 rounded-lg text-sm font-semibold"
                    >
                      {Icon && <Icon className="size-5 fill-[url(#tech-icon-gradient)]" aria-hidden="true" />}
                      {tool.title}
                    </li>
                  );
                })}
              </ul>
              <svg className="size-0 absolute" aria-hidden="true">
                <linearGradient id="tech-icon-gradient">
                  <stop offset="0%" stopColor="rgb(110 231 183)" />
                  <stop offset="100%" stopColor="rgb(56 189 248)" />
                </linearGradient>
              </svg>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 lg:grid-cols-3">
            <Card className="md:col-span-3 lg:col-span-2 pb-8 md:pb-10">
              <div className="flex items-baseline justify-between gap-4">
                <CardHeader title="Now" className="md:py-0" />
                <span className="text-xs text-white/50 shrink-0">Updated {NOW_UPDATED}</span>
              </div>
              <ul className="mt-5 flex flex-col gap-2.5 lg:-mx-6">
                {now.map((item) => (
                  <li key={item} className="flex gap-3 text-sm md:text-base text-white/80">
                    <span className="mt-2 size-1.5 rounded-full bg-gradient-to-r from-emerald-300 to-sky-400 shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-2 lg:-mx-6" aria-label="Hobbies">
                {hobbies.map((h) => (
                  <li
                    key={h}
                    className="text-xs font-semibold text-gray-950 bg-gradient-to-r from-emerald-300 to-sky-400 rounded-full px-3 py-1"
                  >
                    {h}
                  </li>
                ))}
              </ul>
            </Card>
            <Card className="min-h-[320px] !p-0 relative md:col-span-2 overflow-hidden lg:col-span-1">
              <Image
                src={Keller}
                alt="Map of Keller, Texas, where I grew up"
                className="absolute inset-0 h-full w-full object-cover object-center"
                quality={100}
              />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-20 rounded-full after:content-[''] after:absolute after:inset-0 after:outline after:outline-2 after:-outline-offset-2 after:rounded-full after:outline-gray-950/30 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-300 to-sky-400 -z-20 animate-ping [animation-duration:2s]"></div>
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-300 to-sky-400 -z-10"></div>
                <Image
                  src={smileImage}
                  alt=""
                  className="w-16 h-17 pb-2.5 pl-0.5 object-contain rounded-full relative z-10"
                  quality={100}
                />
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
