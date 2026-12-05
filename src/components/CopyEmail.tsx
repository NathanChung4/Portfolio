"use client";
import { useState } from "react";

/** The email as a mailto link, plus a button that copies it (with a fallback for browsers that refuse the clipboard API). */
export const CopyEmail = ({ email }: { email: string }) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <a href={`mailto:${email}`} className="font-semibold underline inline-block py-1">
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="inline-flex items-center h-7 px-2.5 rounded-md bg-gray-900/10 hover:bg-gray-900/20 text-xs font-semibold transition active:scale-[.97]"
        aria-live="polite"
      >
        {copied ? "Copied ✓" : "Copy"}
      </button>
    </span>
  );
};
