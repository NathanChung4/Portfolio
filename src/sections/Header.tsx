"use client";
import { useState, useEffect, useMemo } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import LinkedInIcon from "@/assets/icons/linkedIn.svg";

const SECTIONS = ["Home", "Experience", "Projects", "About", "Contact"] as const;

export const Header = () => {
  const [activeItem, setActiveItem] = useState("Home");
  const pathname = usePathname();
  const onArticles = pathname.startsWith("/articles");

  // Built once per route, so the scroll listener below isn't re-attached on every render.
  const navItems = useMemo(
    () => [
      ...SECTIONS.map((name) => {
        const id = name.toLowerCase();
        return {
          name,
          id,
          href: onArticles ? (name === "Home" ? "/" : `/#${id}`) : `#${id}`,
          isInternal: !onArticles,
        };
      }),
      { name: "Articles", id: "articles", href: "/articles", isInternal: false },
    ],
    [onArticles]
  );

  useEffect(() => {
    if (onArticles) {
      setActiveItem("Articles");
      return;
    }
    if (pathname !== "/") return;

    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // At the very top it's always Home, even before images have loaded
      // and the page has reached its full height.
      if (window.scrollY < 50) {
        setActiveItem("Home");
        return;
      }

      // Near the bottom of the page, Contact is the last thing on screen.
      if (window.scrollY + windowHeight >= documentHeight - 200) {
        setActiveItem("Contact");
        return;
      }

      // Pick the section with the most area on screen.
      const viewportTop = window.scrollY + 100; // header offset
      const viewportBottom = window.scrollY + windowHeight;
      let maxVisibleArea = 0;
      let mostVisibleSection = "Home";

      for (const item of navItems) {
        if (!item.isInternal) continue;
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        const visible = Math.max(0, Math.min(bottom, viewportBottom) - Math.max(top, viewportTop));
        if (visible > maxVisibleArea) {
          maxVisibleArea = visible;
          mostVisibleSection = item.name;
        }
      }
      setActiveItem(mostVisibleSection);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("load", handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("load", handleScroll);
    };
  }, [pathname, onArticles, navItems]);

  return (
    <header className="flex justify-center items-center fixed top-3 w-full z-20 px-2">
      <nav
        aria-label="Main"
        className="flex gap-0.5 md:gap-1 p-0.5 border border-white/15 rounded-full bg-gray-900/60 backdrop-blur"
      >
        {navItems.map((item) => {
          const isActive = activeItem === item.name;
          const className = `nav-item transition-none ${
            isActive ? "bg-white text-gray-900 hover:bg-white hover:text-gray-900" : "text-white"
          } ${item.name === "Home" ? "hidden min-[420px]:inline-block" : ""}`;

          if (item.isInternal) {
            return (
              <a
                key={item.name}
                href={item.href}
                className={className}
                aria-current={isActive ? "true" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveItem(item.name);
                  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                  document
                    .getElementById(item.id)
                    ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
                  history.replaceState(null, "", item.href);
                }}
              >
                {item.name}
              </a>
            );
          }
          return (
            <Link key={item.name} href={item.href} className={className}>
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="fixed top-3 right-3 hidden lg:block">
        <a
          href="https://www.linkedin.com/in/nathan-chung4/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Nathan Chung on LinkedIn"
          className="flex items-center justify-center w-10 h-10 bg-white/10 backdrop-blur border border-white/15 rounded-full hover:bg-white/20 transition-colors"
        >
          <LinkedInIcon className="w-5 h-5 fill-[url(#linkedin-icon-gradient)]" />
          <svg className="size-0 absolute" aria-hidden="true">
            <linearGradient id="linkedin-icon-gradient">
              <stop offset="0%" stopColor="rgb(110 231 183)" />
              <stop offset="100%" stopColor="rgb(56 189 248)" />
            </linearGradient>
          </svg>
        </a>
      </div>
    </header>
  );
};
