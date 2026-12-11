"use client";

import Image from "next/image";
import { useState } from "react";
import type { Screenshot } from "@/lib/projects";

const themes = [
  { value: "dark", label: "Dark" },
  { value: "light", label: "Light" },
] as const;

/**
 * Project screenshots, one under the other. Each opens full size in a new tab.
 * Screenshots with a dark version can be switched between dark and light.
 */
export default function ScreenshotGallery({ screenshots }: { screenshots: Screenshot[] }) {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const canSwitch = screenshots.some((s) => s.srcDark);

  return (
    <div>
      {canSwitch && (
        <div
          role="group"
          aria-label="Screenshot theme"
          className="mx-auto mb-6 flex w-fit gap-1 rounded-full border border-white/10 bg-zinc-950/70 p-1"
        >
          {themes.map((t) => (
            <button
              key={t.value}
              type="button"
              aria-pressed={theme === t.value}
              onClick={() => setTheme(t.value)}
              className="cursor-pointer rounded-full px-4 py-1.5 text-sm text-zinc-400 transition-colors hover:text-white aria-pressed:bg-white aria-pressed:text-zinc-950"
            >
              {t.label}
            </button>
          ))}
        </div>
      )}

      <ul className="space-y-8" aria-label="Screenshots">
        {screenshots.map((s) => {
          const portrait = s.height > s.width;
          const src = theme === "dark" && s.srcDark ? s.srcDark : s.src;
          return (
            <li key={s.src}>
              <figure className={portrait ? "mx-auto max-w-[320px]" : undefined}>
                <a
                  href={src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 transition-colors hover:border-sky-300"
                >
                  <Image
                    src={src}
                    alt={s.alt}
                    width={s.width}
                    height={s.height}
                    sizes={portrait ? "320px" : "(min-width: 768px) 768px, 100vw"}
                    quality={90}
                    className="h-auto w-full"
                  />
                </a>
                <figcaption className="mt-3 text-center text-sm text-zinc-500">{s.caption}</figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
