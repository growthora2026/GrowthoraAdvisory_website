"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { Phone, Mail, MapPin, ArrowRight, ArrowUpRight, Send, ChevronLeft, ChevronRight } from "lucide-react";

interface Point {
  x: number;
  y: number;
}

interface LineData {
  w: number;
  h: number;
  points: Point[];
}

const OFFICES = [
  {
    id: "lucknow",
    name: "Lucknow",
    address: "Unit No. 806A, 8th Floor, Levana Cyber Heights, Vibhuti Khand, Gomti Nagar, Lucknow, Uttar Pradesh - 226010",
    image: "/lucknow.jpg",
  },
  {
    id: "jaipur",
    name: "Jaipur",
    address: "Plot No. 350 Ramkripa Tower, 3rd Floor, Himmat Nagar, Bajaj Nagar, Tonk Road, Jaipur, Rajasthan",
    image: "/jaipur.webp",
  },
  {
    id: "ahmedabad",
    name: "Ahmedabad",
    address: "A-204, Empire Business Hub, Nr Shukan Mall, Science City Road, Sola, Ahmedabad, Gujarat",
    image: "/ahemdabad.webp",
  },
  {
    id: "pune",
    name: "Pune",
    address: "Office No. 902, Maruti Millennium Tower, Pune-Mumbai Highway, Baner, Pune, Maharashtra",
    image: "/pune.webp",
  },
  {
    id: "bengaluru",
    name: "Bengaluru",
    address: "MFAR Silver Line Tech Park, Hub.iTrosys, Plot No. 180, EPIP Zone, Whitefield, Bengaluru, Karnataka",
    image: "/benglore.webp",
  },
  {
    id: "chennai",
    name: "Chennai",
    address: "Workzen Business Centre, 73C, Secretariat Colony, Venkatapuram, Ambattur, Chennai, Tamil Nadu - 600053",
    image: "/chennai.webp",
  },
];

const OFFICE_PIN_POSITIONS: Record<string, { left: number; top: number }> = {
  jaipur: { left: 33.2, top: 41.0 },
  ahmedabad: { left: 24.2, top: 51.5 },
  pune: { left: 27.9, top: 64.0 },
  bengaluru: { left: 38.2, top: 79.2 },
  chennai: { left: 45.4, top: 77.6 },
  lucknow: { left: 47.2, top: 41.2 },
};

const getFallbackPoints = (w: number, h: number): Point[] => {
  return OFFICES.map((o) => {
    const pos = OFFICE_PIN_POSITIONS[o.id] || { left: 50, top: 50 };
    return {
      x: (pos.left / 100) * w,
      y: (pos.top / 100) * h - (h > 600 ? 15 : 6),
    };
  });
};

const mapsLink = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

export function SiteFooter() {
  const router = useRouter();
  const pathname = usePathname();

  const canvasRef = useRef<HTMLDivElement>(null);
  const officesTrackRef = useRef<HTMLDivElement>(null);

  // Desktop carousel: cards are rendered twice so it can loop forward endlessly.
  // When we reach the copy, jump back silently by one set width, then animate.
  const scrollOffices = (dir: 1 | -1) => {
    const track = officesTrackRef.current;
    if (!track) return;
    const cards = track.querySelectorAll<HTMLElement>(".office-card");
    if (cards.length < 2) return;
    const step = cards[1].offsetLeft - cards[0].offsetLeft;
    const setWidth = step * (cards.length / 2);
    if (dir === 1 && track.scrollLeft >= setWidth - 2) {
      track.scrollTo({ left: track.scrollLeft - setWidth, behavior: "auto" });
    } else if (dir === -1 && track.scrollLeft <= 2) {
      track.scrollTo({ left: track.scrollLeft + setWidth, behavior: "auto" });
    }
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  // Autoplay the office carousel across all viewports; pause while hovered or focused
  const [officesPaused, setOfficesPaused] = useState(false);
  useEffect(() => {
    if (officesPaused) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = setInterval(() => {
      if (!reduceMotion.matches && !document.hidden) scrollOffices(1);
    }, 3000);
    return () => clearInterval(timer);
  }, [officesPaused]);
  const [lineData, setLineData] = useState<LineData>({
    w: 1000,
    h: 1050,
    points: getFallbackPoints(1000, 1050),
  });
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  // If on dashboard, do not render website footer
  if (pathname?.startsWith("/dashboard")) {
    return null;
  }

  // Measure office pins and construct SVG connector curve
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const measure = () => {
      if (!canvas) return;
      const canvasRect = canvas.getBoundingClientRect();
      if (canvasRect.width === 0 || canvasRect.height === 0) return;
      const icons = Array.from(canvas.querySelectorAll(".map-pin-icon")) as HTMLElement[];

      if (icons.length !== OFFICES.length) return;

      const points = icons.map((icon) => {
        const r = icon.getBoundingClientRect();
        return {
          x: r.left + r.width / 2 - canvasRect.left,
          y: r.top + r.height * (21 / 30) - canvasRect.top,
        };
      });

      setLineData({
        w: canvasRect.width,
        h: canvasRect.height,
        points,
      });
    };

    measure();
    requestAnimationFrame(measure);
    const timers = [
      setTimeout(measure, 50),
      setTimeout(measure, 150),
      setTimeout(measure, 400),
      setTimeout(measure, 1000),
      setTimeout(measure, 2500),
    ];

    const img = canvas.querySelector("img");
    if (img) {
      if (img.complete) {
        measure();
      } else {
        img.addEventListener("load", measure);
      }
    }

    if (typeof document !== "undefined" && document.fonts) {
      document.fonts.ready.then(measure);
    }

    const ro = new ResizeObserver(() => {
      measure();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          measure();
          requestAnimationFrame(measure);
        }
      },
      { rootMargin: "300px" }
    );
    io.observe(canvas);

    window.addEventListener("resize", measure);

    return () => {
      timers.forEach(clearTimeout);
      img?.removeEventListener("load", measure);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const buildPath = (points: Point[]) => {
    if (!points || points.length < 2) return "";
    let path = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i];
      const p1 = points[i + 1];
      const dx = p1.x - p0.x;
      const dy = p1.y - p0.y;
      const c1x = p0.x + dx * 0.6;
      const c1y = p0.y + dy * 0.15;
      const c2x = p1.x - dx * 0.3;
      const c2y = p1.y - dy * 0.35;
      path += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p1.x} ${p1.y}`;
    }
    return path;
  };

  const handleServiceClick = (path: string) => {
    router.push(path);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setTimeout(() => {
        setNewsletterEmail("");
      }, 2000);
    }
  };

  return (
    <footer className="premium-footer">
      <div className="premium-footer-top">
        <div className="premium-footer-grid">
          {/* 1. Brand Section */}
          <div className="footer-brand-section">
            <Link href="/" aria-label="Growthora Home">
              <Image
                src="/logofooter.png"
                alt="Growthora"
                width={180}
                height={50}
                className="footer-brand-logo"
                loading="lazy"
              />
            </Link>
            <h3 className="footer-tagline">
              &ldquo;From Enterprises
              <br />
              to a Stronger Tomorrow&rdquo;
            </h3>
            <p className="footer-desc">
              Your trusted partner for business growth, government schemes, funding, compliance and end-to-end business support.
            </p>
          </div>

          {/* 2. Services Column */}
          <div className="footer-links-col">
            <h4>Our Services</h4>
            <ul className="footer-links-list">
              <li>
                <Link href="/services/registration">
                  Registration <ArrowRight size={14} />
                </Link>
              </li>
              <li>
                <Link href="/services/finance-funding">
                  Finance &amp; Funding <ArrowRight size={14} />
                </Link>
              </li>
              <li>
                <Link href="/services/certifications">
                  Certifications <ArrowRight size={14} />
                </Link>
              </li>
              <li>
                <Link href="/services/digital-marketing">
                  Digital Marketing <ArrowRight size={14} />
                </Link>
              </li>
              <li>
                <Link href="/services/operations">
                  Operations <ArrowRight size={14} />
                </Link>
              </li>
              <li>
                <Link href="/services/legal-ca">
                  Legal &amp; CA <ArrowRight size={14} />
                </Link>
              </li>
              <li>
                <Link href="/services/msme-benefits">
                  MSME Benefits <ArrowRight size={14} />
                </Link>
              </li>
              <li>
                <Link href="/services/ipo">
                  IPO &amp; Valuation <ArrowRight size={14} />
                </Link>
              </li>
            </ul>
          </div>

          {/* 3. Popular Schemes Column */}
          <div className="footer-links-col">
            <h4>Popular Schemes</h4>
            <ul className="footer-links-list">
              <li>
                <Link href="/schemes/pmegp">PMEGP</Link>
              </li>
              <li>
                <Link href="/schemes/mudra-loan">Mudra Loan</Link>
              </li>
              <li>
                <Link href="/schemes/cgtmse">CGTMSE</Link>
              </li>
              <li>
                <Link href="/schemes/startup-india-seed-fund">Startup India</Link>
              </li>
              <li>
                <Link href="/schemes/standup-india">Stand-Up India</Link>
              </li>
              <li>
                <Link href="/schemes/zed-scheme">CLCSS / ZED</Link>
              </li>
              <li>
                <Link href="/schemes/nidhi-prayas">NIDHI Schemes</Link>
              </li>
              <li className="highlight-link">
                <Link href="/schemes">
                  View All Schemes <ArrowRight size={14} />
                </Link>
              </li>
            </ul>
          </div>

          {/* 4. Company Column */}
          <div className="footer-links-col">
            <h4>Company</h4>
            <ul className="footer-links-list">
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/success-stories">Success Stories</Link>
              </li>
              <li>
                <Link href="/gallery">Gallery</Link>
              </li>
              <li>
                <Link href="/growthora-insights">Growthora Insights</Link>
              </li>
              <li>
                <Link href="/blog">Blogs</Link>
              </li>
              <li>
                <Link href="/business-suchna">Business Suchna</Link>
              </li>
              <li>
                <Link href="/careers">Careers</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
              <li>
                <Link href="/case-studies">Case Studies</Link>
              </li>
              <li>
                <a href="/company-profile.pdf" target="_blank" rel="noopener noreferrer">
                  Company Profile (PDF)
                </a>
              </li>
            </ul>
          </div>

          {/* 5. Contact & Socials */}
          <div className="footer-contact-col">
            <h4>Get in Touch</h4>
            <a href="tel:+917486059798" className="contact-card">
              <div className="contact-icon-wrapper">
                <Phone size={18} />
              </div>
              <div className="contact-info">
                <strong>+91 74860 59798</strong>
                <span>Direct Helpline</span>
              </div>
            </a>
            <a href="tel:18004102598" className="contact-card">
              <div className="contact-icon-wrapper">
                <Phone size={18} />
              </div>
              <div className="contact-info">
                <strong>1800 410 2598</strong>
                <span>Toll-Free Number</span>
              </div>
            </a>
            <a href="mailto:info@growthoraadvisory.com" className="contact-card">
              <div className="contact-icon-wrapper">
                <Mail size={18} />
              </div>
              <div className="contact-info">
                <strong>info@growthoraadvisory.com</strong>
              </div>
            </a>

            <h4 className="mt-6">Follow Us</h4>
            <div className="social-links">
              <a
                href="https://www.linkedin.com/company/growthora-advisory-private-limited/home/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon linkedin"
                aria-label="LinkedIn"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
              <a
                href="https://www.instagram.com/growthora_advisory?stkn=MTVjejR6ODB0MGNrZw=="
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon instagram"
                aria-label="Instagram"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a
                href="https://www.facebook.com/share/1TdvSogAKd/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon facebook"
                aria-label="Facebook"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
            </div>
          </div>

          {/* 6. India Map Section */}
          <div className="footer-map-section">
            <div className="map-container">
              <div className="india-map-canvas" ref={canvasRef}>
                <img
                  src="/images/india_map.webp"
                  alt="India Map"
                  loading="lazy"
                  className="india-map-image"
                />
                {OFFICES.map((office) => (
                  <a
                    key={office.id}
                    className={`map-pin pin-${office.id}`}
                    href={mapsLink(office.address)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${office.name} office on Google Maps`}
                  >
                    <svg
                      className="map-pin-icon"
                      viewBox="0 0 24 30"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12 0C7.58 0 4 3.58 4 8c0 5.25 8 13 8 13s8-7.75 8-13c0-4.42-3.58-8-8-8zm0 11.5c-1.93 0-3.5-1.57-3.5-3.5S10.07 4.5 12 4.5 15.5 6.07 15.5 8 13.93 11.5 12 11.5z"
                        fill="#ea580c"
                      />
                      <circle cx="12" cy="8" r="3.5" fill="#fff" />
                    </svg>
                    <div className="map-pin-shadow"></div>
                    <span>{office.name}</span>
                  </a>
                ))}

                {/* Elegant curved orange connection lines */}
                {lineData.points.length >= 2 && (
                  <svg
                    className="map-connections"
                    width={lineData.w > 500 ? "100%" : lineData.w}
                    height={lineData.h > 500 ? "100%" : lineData.h}
                    viewBox={`0 0 ${lineData.w} ${lineData.h}`}
                  >
                    <path
                      d={buildPath(lineData.points)}
                      fill="none"
                      stroke="#ea580c"
                      strokeWidth={lineData.w > 500 ? "5.5" : "1.8"}
                      strokeLinecap="round"
                      opacity="0.9"
                    />
                  </svg>
                )}
              </div>

              <div className="map-copy">
                <div className="pan-india-badge">
                  <div className="badge-arrow">
                    <svg
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M7 17C10.5 13.5 15.5 10 20 8"
                        stroke="#ea580c"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M14 7.5L20.5 7.5L20.5 14"
                        stroke="#ea580c"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span>
                    Pan India
                    <br />
                    Support
                  </span>
                </div>

                <h3 className="map-caption">
                  Expanding
                  <br />
                  Opportunities
                  <br />
                  Across India
                </h3>
              </div>
            </div>

            {/* Skyline Layer */}
            <div className="skyline-layer"></div>
          </div>
        </div>

        {/* 7. Newsletter & Offices Bar */}
        <div className="footer-middle-section">
          <div className="newsletter-card">
            <div className="newsletter-icon">
              <Send size={20} color="#fff" />
            </div>
            <div className="newsletter-content">
              <h3>
                Stay Updated With
                <br />
                New Opportunities
              </h3>
              <p>
                Get the latest schemes, funding updates
                <br />
                and business insights directly in your inbox.
              </p>

              <form onSubmit={handleNewsletterSubmit} className="newsletter-form">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                />
                <button type="submit" aria-label="Subscribe to newsletter">
                  <ArrowRight size={18} />
                </button>
              </form>

              {subscribed ? (
                <p className="text-[11px] text-emerald-400 font-medium">✓ Thank you for subscribing!</p>
              ) : (
                <label className="newsletter-consent">
                  <input type="checkbox" defaultChecked />
                  <span>I agree to receive important updates from Growthora.</span>
                </label>
              )}
            </div>
          </div>

          <div className="offices-section">
            <div className="offices-header-row">
              <h4>Our Offices</h4>
              <div className="offices-nav">
                <button type="button" aria-label="Previous offices" onClick={() => scrollOffices(-1)}>
                  <ChevronLeft size={16} />
                </button>
                <button type="button" aria-label="Next offices" onClick={() => scrollOffices(1)}>
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
            <div
              className="offices-grid"
              ref={officesTrackRef}
              onMouseEnter={() => setOfficesPaused(true)}
              onMouseLeave={() => setOfficesPaused(false)}
              onFocus={() => setOfficesPaused(true)}
              onBlur={() => setOfficesPaused(false)}
            >
              {[0, 1].flatMap((copy) =>
                ["ahmedabad", "jaipur", "lucknow", "bengaluru", "pune", "chennai"].map((id) => {
                const office = OFFICES.find((o) => o.id === id);
                if (!office) return null;
                return (
                  <a
                    key={`${copy}-${id}`}
                    className={`office-card${copy ? " office-card-clone" : ""}`}
                    aria-hidden={copy ? true : undefined}
                    tabIndex={copy ? -1 : undefined}
                    href={mapsLink(office.address)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div className="office-image relative overflow-hidden">
                      <Image
                        src={office.image}
                        alt={`${office.name} Office`}
                        width={300}
                        height={180}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="office-details">
                      <div className="office-header">
                        <h5>{office.name}</h5>
                        <ArrowUpRight size={16} className="ext-icon" />
                      </div>
                      <p>
                        <MapPin size={14} /> {office.address}
                      </p>
                    </div>
                  </a>
                );
              }))}
            </div>
          </div>
        </div>

        {/* Hindi Tagline centered below office images */}
        <div className="hindi-bottom-tagline-wrapper">
          <h3 className="hindi-bottom-tagline">हम बढ़ाएँ आपका बिज़नेस</h3>
        </div>
      </div>

      {/* 8. Bottom Legal Bar */}
      <div className="premium-footer-bottom">
        <div className="legal-bar-container">
          <p>© {new Date().getFullYear()} Growthora Advisory Private Limited. All Rights Reserved.</p>

          <div className="legal-links">
            <Link href="/legal/privacy-policy">Privacy Policy</Link>
            <Link href="/legal/terms">Terms &amp; Conditions</Link>
            <Link href="/legal/refund-policy">Refund Policy</Link>
            <Link href="/sitemap.xml">Sitemap</Link>
          </div>

          <p className="designed-for">
            Designed for a Stronger Tomorrow <span className="orange-dash"></span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export const Footer = SiteFooter;
export default SiteFooter;
