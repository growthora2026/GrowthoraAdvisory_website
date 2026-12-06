"use client";

import { SERVICES } from "@/lib/site";

const n = SERVICES.length;

export function ServiceNav() {
  const scrollToService = (index: number) => {
    const section = document.querySelector<HTMLElement>(".scroll-stack-section");
    if (!section) return;

    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const total = section.offsetHeight - window.innerHeight;
    // card i (0-based) is fully visible at raw = i / (n-1)
    const targetRaw = index / (n - 1);
    const targetY = sectionTop + targetRaw * total;

    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <div className="border-b border-neutral-200 bg-[#F1E9DF]">
      <div className="mx-auto max-w-[1380px] px-6 py-5">
        <div className="flex flex-wrap gap-2.5">
          {SERVICES.map((s, i) => (
            <button
              key={s.slug}
              type="button"
              onClick={() => scrollToService(i)}
              className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-[#F1E9DF] px-4 py-2 text-[0.82rem] font-medium text-neutral-600 transition-colors duration-200 hover:border-evergreen-700 hover:text-evergreen-700"
            >
              <span className="font-display tabular-nums text-[0.7rem] font-bold text-brass-600">
                {String(i + 1).padStart(2, "0")}
              </span>
              {s.title}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
