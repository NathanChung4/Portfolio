import nathanPhoto from "@/assets/images/nathan.jpg";
import Image from "next/image";
import ArrowDown from "@/assets/icons/arrow-down.svg";
import grainImage from "@/assets/images/grain.jpg";
import CvIcon from "@/assets/icons/resume.svg";
import LinkedInIcon from "@/assets/icons/linkedIn.svg";
import GithubIcon from "@/assets/icons/github.svg";

export const HeroSection = () => {
  return (
    <div
      id="home"
      className="pt-32 pb-24 md:pt-44 md:pb-32 lg:pt-52 lg:pb-40 relative z-0 overflow-x-clip"
    >
      <div
        className="absolute inset-0"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent, black 10%, black 70%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent, black 10%, black 70%, transparent)",
        }}
      >
        <div
          className="absolute inset-0 -z-30 opacity-5"
          style={{ backgroundImage: `url(${grainImage.src})` }}
        ></div>
        {/* One soft glow instead of the template's orbiting stars and rings */}
        <div className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 size-[720px] rounded-full bg-[radial-gradient(circle,rgba(110,231,183,0.10),rgba(56,189,248,0.05)_40%,transparent_70%)]" />
      </div>
      <div className="container relative z-10">
        <div className="flex flex-col items-center">
          <div className="rounded-full p-[3px] bg-gradient-to-br from-emerald-300 to-sky-400 shadow-[0_0_60px_rgba(110,231,183,0.25)]">
            <Image
              src={nathanPhoto}
              alt="Nathan Chung"
              priority
              sizes="128px"
              className="size-28 md:size-32 rounded-full object-cover border-4 border-gray-900"
            />
          </div>
          <div className="mt-6 bg-gray-950 border border-gray-800 px-4 py-1.5 inline-flex items-center gap-4 rounded-lg">
            <div className="bg-green-500 size-2.5 rounded-full relative">
              <div className="bg-green-500 absolute inset-0 animate-ping-large rounded-full"></div>
            </div>
            <div className="text-sm font-medium">
              CS Student @ Texas A&amp;M
            </div>
          </div>
        </div>
        <div className="max-w-xl mx-auto">
          <h1 className="font-serif text-3xl md:text-5xl text-center mt-8 tracking-wide">
            Hi! I&apos;m Nathan 🚀
          </h1>
          <p className="mt-4 text-center text-white/60 md:text-lg">
            CS student at Texas A&amp;M and former software engineer intern at
            AMD. I build backend systems and AI tooling, and I contribute to
            Apache Arrow.
          </p>
        </div>
        <div className="flex flex-col md:flex-row justify-center items-center mt-8 gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 border border-white/15 px-6 h-12 rounded-xl font-semibold transition duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-300/50 active:scale-[.97]"
          >
            <span>Explore My Work</span>
            <ArrowDown className="size-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border border-white bg-white text-gray-900 h-12 px-6 rounded-xl font-semibold transition duration-200 hover:-translate-y-1 active:scale-[.97]"
          >
            <span aria-hidden="true">👋</span>
            <span>Let&apos;s Connect</span>
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-white/15 px-6 h-12 rounded-xl font-semibold transition duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-300/50 active:scale-[.97]"
          >
            <CvIcon className="size-5 fill-[url(#cv-icon-gradient)]" />
            <span>Résumé</span>
          </a>
        </div>
        <p className="mt-6 text-center text-sm text-white/60">
          <a href="#order-book" className="underline decoration-emerald-300/60 underline-offset-4 hover:text-white">
            Try the live order book from my C++ matching engine ↓
          </a>
        </p>

        <div className="flex justify-center items-center mt-8 gap-6">
          <a
            href="https://www.linkedin.com/in/nathan-chung4/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="flex items-center justify-center w-12 h-12 bg-white/10 backdrop-blur border border-white/15 rounded-full hover:bg-white/20 transition-colors"
          >
            <LinkedInIcon className="w-6 h-6 fill-[url(#linkedin-hero-icon-gradient)]" />
          </a>
          <a
            href="https://github.com/NathanChung4"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="flex items-center justify-center w-12 h-12 bg-white/10 backdrop-blur border border-white/15 rounded-full hover:bg-white/20 transition-colors"
          >
            <GithubIcon className="w-6 h-6 [&>g]:fill-[url(#github-icon-gradient)] [&>g>path]:fill-[url(#github-icon-gradient)]" />
          </a>

          {/* SVG Gradients */}
          <svg className="size-0 absolute" aria-hidden="true">
            <linearGradient id="cv-icon-gradient">
              <stop offset="0%" stopColor="rgb(110 231 183)" />
              <stop offset="100%" stopColor="rgb(56 189 248)" />
            </linearGradient>
            <linearGradient id="linkedin-hero-icon-gradient">
              <stop offset="0%" stopColor="rgb(110 231 183)" />
              <stop offset="100%" stopColor="rgb(56 189 248)" />
            </linearGradient>
            <linearGradient id="github-icon-gradient">
              <stop offset="0%" stopColor="rgb(110 231 183)" />
              <stop offset="100%" stopColor="rgb(56 189 248)" />
            </linearGradient>
          </svg>
        </div>
      </div>
    </div>
  );
};
