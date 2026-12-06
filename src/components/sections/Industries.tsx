import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { INDUSTRIES } from "@/lib/site";
import FlowingMenu from "@/components/ui/FlowingMenu";

const slug = (s: string) => s.toLowerCase().replace(/[\s&]+/g, "-").replace(/-+/g, "-");

/**
 * Industry-specific images - each one chosen to represent the vertical.
 * Unsplash photos are already allowed in next.config.mjs remotePatterns.
 * These are used as CSS background-images inside the marquee capsules.
 */
const INDUSTRY_IMAGES: Record<string, string> = {
  Agriculture:
    "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=400&fit=crop",
  Manufacturing:
    "https://images.unsplash.com/photo-1565043666747-69f6646db940?w=600&h=400&fit=crop",
  Trader:
    "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=600&h=400&fit=crop",
  Healthcare:
    "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&h=400&fit=crop",
  Education:
    "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop",
  "Information Technology":
    "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop",
  Textile:
    "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=600&h=400&fit=crop",
  Construction:
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop",
  Logistics:
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop",
  Electronics:
    "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop",
  "Food & Beverages":
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop",
  Handicrafts:
    "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=400&fit=crop",
  FinTech:
    "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop",
  "Deep-Tech & AI":
    "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
  "Clean Energy & ClimateTech":
    "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=600&h=400&fit=crop",
  "MedTech & Biotech":
    "https://images.unsplash.com/photo-1583912267550-d6c2ac3196c0?w=600&h=400&fit=crop",
  "Social Impact & NGOs":
    "https://images.unsplash.com/photo-1593113630400-ea4288922497?w=600&h=400&fit=crop",
  "Defence & Aerospace":
    "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?w=600&h=400&fit=crop",
  "Media, Gaming & Animation":
    "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=600&h=400&fit=crop",
  "Dairy & Animal Husbandry":
    "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=600&h=400&fit=crop",
};

/** Twenty industry verticals as a FlowingMenu with edge-detecting marquee hover. */
export function Industries() {
  const menuItems = INDUSTRIES.map((industry) => ({
    link: `/industries/${slug(industry)}`,
    text: industry,
    image: INDUSTRY_IMAGES[industry] || "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=400&fit=crop",
  }));

  return (
    <section className="bg-evergreen-100/50">
      <div className="mx-auto max-w-[1280px] px-6 py-20 lg:py-28">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold tracking-[0.02em] text-brass-600">Who we serve</p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
              Twenty industries, mapped to the right schemes.
            </h2>
          </div>
          <Link
            href="/industries"
            className="shrink-0 font-semibold text-evergreen-700 underline decoration-brass-500 decoration-2 underline-offset-4 hover:decoration-[3px]"
          >
            All industries →
          </Link>
        </div>

        <Reveal>
          <div className="mt-12 overflow-hidden rounded-2xl" style={{ height: 'clamp(560px, 83vw, 1000px)', position: 'relative' }}>
            <FlowingMenu items={menuItems} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
