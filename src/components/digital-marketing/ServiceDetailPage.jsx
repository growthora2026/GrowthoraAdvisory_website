import { useEffect, useRef } from "react";
import { SERVICES } from "./data";
import { SERVICE_DETAILS } from "./serviceDetailsData";
import RelatedServices from "./RelatedServices";
import CustomSoftware3DHero from "./CustomSoftware3DHero";
const img1 = "/growthora-dm/website-dev-hero.png";
const img2 = "/growthora-dm/dm/imgg2.webp";
const img3 = "/growthora-dm/dm/imgg3.webp";
const img4 = "/growthora-dm/dm/imgg4.webp";
const img5 = "/growthora-dm/imgg5.webp";
const img6 = "/growthora-dm/imgg6.webp";
const img7 = "/growthora-dm/imgg7.webp";
const img8 = "/growthora-dm/imgg8.webp";
const img9 = "/growthora-dm/dm/imgg9.webp";
const img10 = "/growthora-dm/dm/imgg10.webp";
const img11 = "/growthora-dm/dm/Growthoraimg.webp";
const img12 = "/growthora-dm/consultant.webp";
const img13 = "/growthora-dm/img7.jpg";
const img14 = "/growthora-dm/img20.webp";
const whyWebImg = "/growthora-dm/why-growthora-web.jpg";
const whyBrainImg = "/growthora-dm/why-growthora-brain.jpg";
const whySeoCoreImg = "/growthora-dm/why-growthora-seo-core.png";
const whyDmCoreImg = "/growthora-dm/why-growthora-dm-core.png";
const whyMobileCoreImg = "/growthora-dm/why-growthora-mobile-core.webp";
const brandingHeroImg = "/growthora-dm/branding-graphic-hero.png";
const brandingWhyImg = "/growthora-dm/branding-graphic-why.png";
const whyBrandingCoreImg = "/growthora-dm/why-growthora-branding-core.png";
const ecommerceHeroImg = "/growthora-dm/ecommerce-hero.png";
const ecommerceWhyImg = "/growthora-dm/ecommerce-why.png";
const whyEcommerceCoreImg = "/growthora-dm/why-growthora-ecommerce-core.png";
const contentHeroImg = "/growthora-dm/content-creation-hero.png";
const contentWhyImg = "/growthora-dm/content-creation-why.png";
const whyContentCoreImg = "/growthora-dm/why-growthora-content-core.png";
const uiuxHeroImg = "/growthora-dm/uiux-hero.png";
const uiuxWhyImg = "/growthora-dm/uiux-why.png";
const whyUiuxCoreImg = "/growthora-dm/why-growthora-uiux-core.png";
const digitalConsultingHeroImg = "/growthora-dm/digital-consulting-hero.png";
const digitalConsultingWhyImg = "/growthora-dm/digital-consulting-why.png";
const whyConsultingCoreImg = "/growthora-dm/why-growthora-consulting-core.png";
const socialMediaHeroImg = "/growthora-dm/social-media-hero.png";
const socialMediaWhyImg = "/growthora-dm/social-media-why.png";
const whySocialCoreImg = "/growthora-dm/why-growthora-social-core.png";
const customSoftwareWhyImg = "/growthora-dm/custom-software-why.png";
const whyCustomCoreImg = "/growthora-dm/why-growthora-custom-core.png";
import "./ServiceDetailPage.css";

const HERO_PHOTOS = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13, img14];
const HERO_PHOTOS_BY_TITLE = {
  "Branding & Graphic Design": brandingHeroImg,
  "UI/UX Design": uiuxHeroImg,
  "E-Commerce Solutions": ecommerceHeroImg,
  "Custom Software": img9,
  "Social Media Management": socialMediaHeroImg,
  "Content Creation": contentHeroImg,
  "Digital Consulting": digitalConsultingHeroImg,
};
const WHY_PHOTOS = [whyWebImg, img9, img10, img11, img12, img13, img14, img1, img2, img3, img4, img5, img6, img7];
const WHY_PHOTOS_BY_TITLE = {
  "Branding & Graphic Design": brandingWhyImg,
  "UI/UX Design": uiuxWhyImg,
  "E-Commerce Solutions": ecommerceWhyImg,
  "Custom Software": customSoftwareWhyImg,
  "Social Media Management": socialMediaWhyImg,
  "Content Creation": contentWhyImg,
  "Digital Consulting": digitalConsultingWhyImg,
};
const CORE_PHOTOS = {
  "SEO & Organic Growth": whySeoCoreImg,
  "SEO Services": whySeoCoreImg,
  "Digital Marketing": whyDmCoreImg,
  "Mobile App Development": whyMobileCoreImg,
  "Branding & Graphic Design": whyBrandingCoreImg,
  "UI/UX Design": whyUiuxCoreImg,
  "E-Commerce Solutions": whyEcommerceCoreImg,
  "Custom Software": whyCustomCoreImg,
  "Social Media Management": whySocialCoreImg,
  "Content Creation": whyContentCoreImg,
  "Digital Consulting": whyConsultingCoreImg,
};

export default function ServiceDetailPage({
  serviceKey,
  onSelectService,
}) {
  const rootRef = useRef(null);
  const idx = typeof serviceKey === "number" ? serviceKey : SERVICES.findIndex((x) => x.title === serviceKey);
  const base = idx >= 0 ? SERVICES[idx] : null;
  const title = typeof serviceKey === "string" ? serviceKey : (base?.title || SERVICES[0].title);
  const extra = SERVICE_DETAILS[title] || SERVICE_DETAILS["Website Development"];
  const s = base || { title, icon: SERVICES[2].icon, details: extra.tagline, points: extra.scope.slice(0, 3) };

  const hashIdx = title.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const photoIdx = (idx >= 0 ? idx : hashIdx) % HERO_PHOTOS.length;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const targets = root.querySelectorAll(".sdp-reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-in"));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [serviceKey, title]);

  return (
    <div className="sdp" ref={rootRef}>
      <section className="sdp-hero">
        <div className="w sdp-hero-grid">
          <div>
            <span className="sdp-badge"><i className="sdp-badge-dot" aria-hidden="true" />GROWTHORA ADVISORY &middot; {s.title.toUpperCase()}</span>
            <h1>
              {s.title.includes(' ') ? (
                <>
                  <span>{s.title.slice(0, s.title.lastIndexOf(' '))}</span>
                  <span className="sdp-title-accent">{s.title.slice(s.title.lastIndexOf(' ') + 1)}</span>
                </>
              ) : (
                s.title
              )}
            </h1>
            <p className="sdp-lead">{extra.tagline}</p>
            <div className="sdp-tags">
              {extra.highlights.map((h) => (
                <span key={h}>{h}</span>
              ))}
            </div>
            <div className="sdp-actions">
              <a className="btn btn-or" href="#sdp-audit">
                Get a Free Consultation &rarr;
              </a>
              <a
                className="btn sdp-wa-btn"
                href={`https://wa.me/917486059798?text=${encodeURIComponent(
                  `Hi Growthora, I want to know more about ${s.title}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <div
            className={`sdp-hero-media${
              s.title === "Custom Software" ? " sdp-hero-media-3d" : " sdp-float"
            }`}
          >
            {s.title === "Custom Software" ? (
              <CustomSoftware3DHero />
            ) : (
              <img
                className="sdp-hero-photo-full"
                src={HERO_PHOTOS_BY_TITLE[s.title] || HERO_PHOTOS[photoIdx]}
                alt={s.title}
              />
            )}
          </div>
        </div>
      </section>

      <section className="sdp-stats-strip">
        <div className="w sdp-stats-grid">
          <div className="sdp-stat"><b>190+</b><span>Indian Brands Scaled</span></div>
          <div className="sdp-stat"><b>3.4x</b><span>Average Client ROI</span></div>
          <div className="sdp-stat"><b>100%</b><span>Asset &amp; Account Ownership</span></div>
          <div className="sdp-stat"><b>0</b><span>Long-Term Lock-In Contracts</span></div>
        </div>
      </section>

      <section className="sdp-section sdp-reveal">
        <div className="w sdp-why-grid">
          <div className="sdp-why-media">
            <img
              src={WHY_PHOTOS_BY_TITLE[s.title] || WHY_PHOTOS[photoIdx]}
              alt={`Why Choose Growthora for ${s.title}`}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <span className="sdp-badge"><i className="sdp-badge-dot" aria-hidden="true" />SMART EXECUTION</span>
            <h2>How Growthora Powers Your <span className="sdp-title-accent">{s.title}</span></h2>
            <p className="sdp-sub">
              Every {s.title.toLowerCase()} project is engineered for speed, search visibility, and measurable lead
              conversion—without bloated retainers or guesswork.
            </p>
            <ul className="sdp-why-list">
              <li><b>Conversion-First Architecture:</b> Clear user journeys, fast load times, and frictionless enquiry flows.</li>
              <li><b>Data &amp; Tracking Ready:</b> GA4, Meta Pixel, and WhatsApp lead attribution configured from day one.</li>
              <li><b>Dedicated Growth Support:</b> Continuous optimisation and monthly performance reviews with your team.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="sdp-section sdp-alt sdp-reveal">
        <div className="w">
          <div className="sdp-sec-head-center">
            <h2>What&apos;s Included in {s.title}</h2>
            <p className="sdp-sub">
              Every engagement is structured around measurable enquiries, clean execution, and full transparency.
            </p>
          </div>
          <div className="sdp-scope-grid">
            {extra.scope.map((item, idx) => (
              <div key={item} className="sdp-scope-item">
                <b>0{idx + 1}</b>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sdp-section sdp-alt sdp-reveal">
        <div className="w">
          <div className="sdp-sec-head-center">
            <h2>How Growthora Delivers {s.title}</h2>
            <p className="sdp-sub">
              Built for Indian startups, MSMEs, and growing brands — transparent execution with measurable business outcomes.
            </p>
          </div>
          <div className="sdp-grid">
            {(extra.process || [
              ["Discovery & Audit", `We review your current ${s.title.toLowerCase()} setup and map the fastest wins.`],
              ["Custom Strategy", "A clear roadmap tailored to your budget, timeline, and business stage."],
              ["Execution & Launch", "Our team handles design, setup, tracking, and optimization under one roof."],
              ["Reporting & Scale", "Plain-language monthly reports focused on leads, enquiries, and ROI."],
            ]).map(([title, desc], idx) => (
              <div key={title} className="sdp-box">
                <span>0{idx + 1}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sdp-stats-strip">
        <div className="w sdp-stats-grid">
          <div className="sdp-stat"><b>190+</b><span>Indian Brands Scaled</span></div>
          <div className="sdp-stat"><b>3.4x</b><span>Average Client ROI</span></div>
          <div className="sdp-stat"><b>100%</b><span>Asset &amp; Account Ownership</span></div>
          <div className="sdp-stat"><b>0</b><span>Long-Term Lock-In Contracts</span></div>
        </div>
      </section>

      <section className="sdp-section sdp-reveal">
        <div className="w sdp-why-grid">
          <div className="sdp-why-media">
            <img
              src={CORE_PHOTOS[s.title] || whyBrainImg}
              alt={`${s.title} core at Growthora`}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <span className="sdp-badge"><i className="sdp-badge-dot" aria-hidden="true" />CORE FOUNDATION</span>
            <h2>{s.title} <span className="sdp-title-accent">Core</span></h2>
            <p className="sdp-sub">
              Every {s.title.toLowerCase()} project is engineered for speed, search visibility, and measurable lead
              conversion—without bloated retainers or guesswork.
            </p>
            <ul className="sdp-why-list">
              <li><b>Conversion-First Architecture:</b> Clear user journeys, fast load times, and frictionless enquiry flows.</li>
              <li><b>Data &amp; Tracking Ready:</b> GA4, Meta Pixel, and WhatsApp lead attribution configured from day one.</li>
              <li><b>Dedicated Growth Support:</b> Continuous optimisation and monthly performance reviews with your team.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="sdp-section sdp-alt sdp-reveal">
        <div className="w sdp-faq-grid">
          <div className="sdp-faq-intro">
            <span className="sdp-kicker">GOT QUESTIONS?</span>
            <h2>Frequently Asked Questions</h2>
            <p className="sdp-sub">
              Clear answers about timelines, ownership, and how Growthora delivers {s.title}.
            </p>
            <a
              className="sdp-faq-ask"
              href={`https://wa.me/917486059798?text=${encodeURIComponent(
                `Hi Growthora, I have a question about ${s.title}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ask us directly on WhatsApp &rarr;
            </a>
          </div>
          <div className="sdp-faqs">
            {extra.faqs.map(([q, a], idx) => (
              <details key={q} open={idx === 0} className="sdp-faq-item">
                <summary>
                  <span className="sdp-faq-num">0{idx + 1}</span>
                  <span>{q}</span>
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <RelatedServices
        key={s.title}
        serviceKey={serviceKey}
        onSelectService={onSelectService}
      />

      <section id="sdp-audit" className="sdp-cta">
        <div className="w sdp-cta-box">
          <div className="sdp-cta-copy">
            <span className="sdp-kicker">FREE 30-MIN CONSULTATION</span>
            <h2>Ready to Start {s.title}?</h2>
            <p>Talk to our Jaipur team for a tailored roadmap and transparent quote—zero obligation.</p>
          </div>
          <div className="sdp-actions">
            <a className="btn btn-or" href="tel:+917486059798">
              Call +91 74860 59798
            </a>
            <a
              className="btn sdp-wa-btn"
              href={`https://wa.me/917486059798?text=${encodeURIComponent(
                `Hi Growthora, I would like a quote for ${s.title}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
