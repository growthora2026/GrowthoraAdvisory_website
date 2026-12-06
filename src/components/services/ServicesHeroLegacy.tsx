"use client";

import type { MouseEvent } from "react";
import { ArrowRight, ShieldCheck, Users } from "lucide-react";
import { ServiceEcosystem } from "./ServiceEcosystem";
import "@/styles/service2.css";

type ServicesHeroLegacyProps = {
  onOpenConsultation: () => void;
};

export function ServicesHeroLegacy({
  onOpenConsultation,
}: ServicesHeroLegacyProps) {
  const scrollToAdvisoryPractices = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const element = document.getElementById("advisory-practices");
    if (element) {
      const yOffset = -90;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section className="service2-hero-wrapper pt-[60px] md:pt-[80px] relative w-full overflow-hidden bg-[#FFF9F5]">
      <div className="s2-hero-ambient-glow" aria-hidden="true" />
      <div className="s2-hero-corner-glow-left" aria-hidden="true" />

      <div className="service2-hero">
        <div className="service2-hero-content">
          <div className="s2-hero-badge">
            <span className="s2-hero-badge-line" aria-hidden="true" />
            <span className="s2-hero-badge-text">OUR SERVICES</span>
          </div>

          <h1 className="s2-hero-title">
            <span className="s2-hero-title-line1">Your Business. Our Expertise.</span>
            <span className="s2-hero-title-line2">
              <span>Every Stage of </span>
              <span className="s2-hero-underline-wrap">
                <span>Growth.</span>
                <svg
                  className="s2-hero-curved-underline"
                  viewBox="0 0 180 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M 2 11 C 55 1.5, 125 1.5, 178 11 C 125 5, 55 5, 2 11 Z"
                    fill="#FF5B00"
                  />
                </svg>
              </span>
            </span>
          </h1>

          <p className="s2-hero-description">
            From business registration and funding to compliance and expansion,
            we provide expert advisory and end-to-end support to help your
            business grow.
          </p>

          <div className="s2-hero-cta-group">
            <button
              type="button"
              className="s2-btn-primary"
              onClick={onOpenConsultation}
            >
              <span>Book a Free Consultation</span>
              <ArrowRight size={18} strokeWidth={2.5} className="s2-btn-arrow" />
            </button>

            <a
              href="#advisory-practices"
              className="s2-btn-secondary"
              onClick={scrollToAdvisoryPractices}
            >
              <span>Explore Services</span>
              <ArrowRight size={18} strokeWidth={2.2} className="s2-btn-arrow" />
            </a>
          </div>

          <div className="s2-hero-trust-indicators">
            <div className="s2-trust-item">
              <div className="s2-trust-icon-box" aria-hidden="true">
                <Users size={20} strokeWidth={2.4} />
              </div>
              <span className="s2-trust-text">
                Multi-disciplinary
                <br />
                Advisory Team
              </span>
            </div>

            <div className="s2-trust-divider" aria-hidden="true" />

            <div className="s2-trust-item">
              <div className="s2-trust-icon-box" aria-hidden="true">
                <ShieldCheck size={20} strokeWidth={2.4} />
              </div>
              <span className="s2-trust-text">
                End-to-End
                <br />
                Execution
              </span>
            </div>
          </div>
        </div>

        <div className="service2-hero-visual">
          <ServiceEcosystem />
        </div>
      </div>
    </section>
  );
}
