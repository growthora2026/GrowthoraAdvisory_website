"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Handshake,
  Building2,
  GraduationCap,
  Lightbulb,
  Users,
  BarChart3,
  Sprout,
  IndianRupee,
  ShieldCheck,
  Globe,
  CheckCircle2,
  FlaskConical,
  Compass,
  Rocket,
  Zap,
  TrendingUp,
  Store,
  LucideIcon
} from "lucide-react";
import "./ecosystem.css";

function getBadgeIcon(badge: string) {
  const b = badge.toUpperCase().trim();
  switch (b) {
    case "POLICY":
      return <ShieldCheck size={11} strokeWidth={2.5} />;
    case "FUNDING":
      return <IndianRupee size={11} strokeWidth={2.5} />;
    case "ACCESS":
      return <Globe size={11} strokeWidth={2.5} />;
    case "COMPLIANCE":
      return <CheckCircle2 size={11} strokeWidth={2.5} />;
    case "RESEARCH":
      return <FlaskConical size={11} strokeWidth={2.5} />;
    case "MENTORSHIP":
      return <Compass size={11} strokeWidth={2.5} />;
    case "STARTUP SUPPORT":
      return <Rocket size={11} strokeWidth={2.5} />;
    case "INCUBATION":
      return <Sprout size={11} strokeWidth={2.5} />;
    case "IDEAS":
      return <Lightbulb size={11} strokeWidth={2.5} />;
    case "ACCELERATION":
      return <Zap size={11} strokeWidth={2.5} />;
    case "SCALE":
      return <TrendingUp size={11} strokeWidth={2.5} />;
    case "MARKET ACCESS":
      return <Store size={11} strokeWidth={2.5} />;
    default:
      return <IndianRupee size={11} strokeWidth={2.5} />;
  }
}

interface Partner {
  name: string;
  logo: string;
}

interface OrbitData {
  title: string;
  subtitle: string;
  color: "purple" | "green" | "orange";
  icon: LucideIcon;
  bgVideo?: string;
  bgImage?: string;
  partners: Partner[];
  labelNum: string;
  labelText: string;
  topSubtitle: string;
  innerBadges: string[];
}

const govPartners: Partner[] = [
  { name: "NITI Aayog", logo: "/images/ecosystem/growthora_ecosystem_assets/05_niti_aayog_aim.webp" },
  { name: "Ministry of MSME", logo: "/images/ecosystem/growthora_ecosystem_assets/11_msme.webp" },
  { name: "DPIIT Startup India", logo: "/images/ecosystem/growthora_ecosystem_assets/06_dpiit_startup_india.webp" },
  { name: "SIDBI", logo: "/images/ecosystem/growthora_ecosystem_assets/08_sidbi.webp" },
  { name: "NSIC", logo: "/images/ecosystem/growthora_ecosystem_assets/09_nsic.webp" },
  { name: "KVIC", logo: "/images/ecosystem/growthora_ecosystem_assets/12_kvic.webp" },
  { name: "GeM", logo: "/images/ecosystem/growthora_ecosystem_assets/18_gem.webp" }
];

const iitPartners: Partner[] = [
  { name: "IIMA Ventures", logo: "/images/ecosystem/growthora_ecosystem_assets/20_iima_ventures.webp" },
  { name: "SINE IIT Bombay", logo: "/images/ecosystem/growthora_ecosystem_assets/07_sine_iit_bombay.webp" },
  { name: "IITM Incubation Cell", logo: "/images/ecosystem/growthora_ecosystem_assets/15_iitm_incubation_cell.webp" },
  { name: "TIDES IIT Roorkee", logo: "/images/ecosystem/growthora_ecosystem_assets/04_tides_iit_roorkee.webp" },
  { name: "FITT IIT Delhi", logo: "/images/ecosystem/growthora_ecosystem_assets/19_fitt.webp" }
];

const hubPartners: Partner[] = [
  { name: "T-Hub", logo: "/images/ecosystem/growthora_ecosystem_assets/01_t_hub.webp" },
  { name: "Villgro", logo: "/images/ecosystem/growthora_ecosystem_assets/02_villgro.webp" },
  { name: "Venture Center", logo: "/images/ecosystem/growthora_ecosystem_assets/03_venture_center.webp" },
  { name: "NASSCOM", logo: "/images/ecosystem/growthora_ecosystem_assets/10_nasscom.webp" },
  { name: "iCreate", logo: "/images/ecosystem/growthora_ecosystem_assets/16_icreate.webp" },
  { name: "GUSEC", logo: "/images/ecosystem/growthora_ecosystem_assets/17_gusec.webp" },
  { name: "JioGenNext", logo: "/images/ecosystem/growthora_ecosystem_assets/14_jio_gennext.webp" },
  { name: "KIIT TBI", logo: "/images/ecosystem/growthora_ecosystem_assets/13_kiit_tbi_tto.webp" }
];

function PartnerNode({
  partner,
  index,
  total,
  radius
}: {
  partner: Partner;
  index: number;
  total: number;
  radius: number;
}) {
  const angle = (360 / total) * index;
  const radian = (angle - 90) * (Math.PI / 180);

  const x = Math.cos(radian) * radius;
  const y = Math.sin(radian) * radius;

  const style: React.CSSProperties = {
    left: `calc(50% + ${x}px)`,
    top: `calc(50% + ${y}px)`
  };

  return (
    <div className="eco-partner-node-wrapper" style={style}>
      <div className="eco-partner-node">
        <Image
          src={partner.logo}
          alt={partner.name}
          width={36}
          height={36}
          loading="lazy"
          className="eco-partner-logo"
        />
        <div className="eco-partner-tooltip">{partner.name}</div>
      </div>
    </div>
  );
}

function EcosystemOrbit({ data }: { data: OrbitData }) {
  const {
    title,
    subtitle,
    color,
    bgImage,
    bgVideo,
    icon: Icon,
    partners,
    labelNum,
    labelText,
    topSubtitle,
    innerBadges
  } = data;
  const [radius, setRadius] = useState(200);
  const [inView, setInView] = useState(false);
  const orbitRef = React.useRef<HTMLDivElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const handleResize = () => {
      if (typeof window !== "undefined") {
        if (window.innerWidth <= 600) {
          setRadius(150);
        } else if (window.innerWidth <= 1200) {
          setRadius(170);
        } else {
          setRadius(200);
        }
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const el = orbitRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const isVisible = entry.isIntersecting;
        setInView(isVisible);
        if (videoRef.current) {
          if (isVisible) {
            videoRef.current.play().catch(() => {});
          } else {
            videoRef.current.pause();
          }
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={orbitRef} className="eco-orbit-wrapper" data-color={color}>
      {/* Micro Label */}
      <div className="eco-micro-label-wrapper">
        <div className="eco-micro-label">
          <span className="eco-micro-num">{labelNum}</span>
          <span className="eco-micro-text">{labelText}</span>
        </div>
        {topSubtitle && <div className="eco-micro-subtitle">{topSubtitle}</div>}
      </div>

      {/* Rotating Layer containing ring and nodes */}
      <div className="eco-orbit-rotating-layer">
        <div className="eco-orbit-ring"></div>
        {partners.map((partner, index) => (
          <PartnerNode
            key={index}
            partner={partner}
            index={index}
            total={partners.length}
            radius={radius}
          />
        ))}
      </div>

      {/* Static Center Circle */}
      <div className="eco-center-circle-wrapper">
        <div className="eco-center-inner-ring">
          {innerBadges &&
            innerBadges.map((badge, idx) => {
              const angle = (360 / innerBadges.length) * idx - 45;
              const radian = (angle - 90) * (Math.PI / 180);
              const innerRadius = 145;
              const x = Math.cos(radian) * innerRadius;
              const y = Math.sin(radian) * innerRadius;

              return (
                <div
                  key={idx}
                  className="eco-inner-badge"
                  style={{
                    transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`
                  }}
                >
                  {getBadgeIcon(badge)}
                  <span>{badge}</span>
                </div>
              );
            })}
        </div>

        <div className="eco-center-circle">
          {bgVideo && inView ? (
            <video
              ref={videoRef}
              className="eco-center-bg eco-center-video"
              src={bgVideo}
              autoPlay
              loop
              muted
              playsInline
              preload="none"
            />
          ) : bgImage ? (
            <div
              className="eco-center-bg"
              style={{ backgroundImage: `url(${bgImage})` }}
            />
          ) : null}
          <div className="eco-center-content">
            <div className="eco-center-icon">
              <Icon size={22} />
            </div>
            <h3
              className="eco-center-title"
              dangerouslySetInnerHTML={{ __html: title }}
            ></h3>
            <p
              className="eco-center-subtitle"
              dangerouslySetInnerHTML={{ __html: subtitle }}
            ></p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImpactStrip() {
  return (
    <div className="eco-impact-strip">
      <div className="eco-impact-item">
        <div className="eco-impact-icon orange">
          <Users size={22} />
        </div>
        <div className="eco-impact-text">
          <div className="eco-impact-val">500+</div>
          <div className="eco-impact-label">Ecosystem Partners</div>
        </div>
      </div>

      <div className="eco-impact-item">
        <div className="eco-impact-icon purple">
          <BarChart3 size={22} />
        </div>
        <div className="eco-impact-text">
          <div className="eco-impact-val">1000s</div>
          <div className="eco-impact-label">Founders Empowered</div>
        </div>
      </div>

      <div className="eco-impact-item">
        <div className="eco-impact-icon green">
          <Handshake size={22} />
        </div>
        <div className="eco-impact-text">
          <div className="eco-impact-val">Stronger</div>
          <div className="eco-impact-label green-accent">Together as One</div>
        </div>
      </div>

      <div className="eco-impact-item">
        <div className="eco-impact-icon copper">
          <Sprout size={22} />
        </div>
        <div className="eco-impact-text">
          <div className="eco-impact-val-sm">Building Brighter</div>
          <div className="eco-impact-label orange-accent">Innovation-Led India</div>
        </div>
      </div>
    </div>
  );
}

export function EcosystemHubsSection() {
  const govData: OrbitData = {
    title: "GOVERNMENT &<br/>REGULATORY BODIES",
    subtitle:
      "Enabling innovation through<br/>policy, funding and national<br/>initiatives.",
    color: "purple",
    icon: Building2,
    bgVideo: "/videogoverment.mp4",
    partners: govPartners,
    labelNum: "01",
    labelText: "POLICY & ACCESS",
    topSubtitle: "Enabling Innovation for a Stronger India",
    innerBadges: ["POLICY", "FUNDING", "ACCESS", "COMPLIANCE"]
  };

  const iitData: OrbitData = {
    title: "IIT & IIM<br/>INCUBATORS",
    subtitle:
      "World-class incubation,<br/>backed by India’s<br/>premier institutions.",
    color: "green",
    icon: GraduationCap,
    bgVideo: "/iitvideo.mp4",
    partners: iitPartners,
    labelNum: "02",
    labelText: "INCUBATION & MENTORSHIP",
    topSubtitle: "Nurturing Ideas. Building Tomorrow.",
    innerBadges: ["RESEARCH", "MENTORSHIP", "STARTUP SUPPORT", "INCUBATION"]
  };

  const hubData: OrbitData = {
    title: "INNOVATION HUBS &<br/>ACCELERATORS",
    subtitle:
      "A thriving ecosystem of<br/>accelerators, labs and<br/>innovation hubs.",
    color: "orange",
    icon: Lightbulb,
    bgVideo: "/innovation.mp4",
    partners: hubPartners,
    labelNum: "03",
    labelText: "INNOVATION & SCALE",
    topSubtitle: "From Ideas to Impact",
    innerBadges: ["IDEAS", "ACCELERATION", "SCALE", "MARKET ACCESS"]
  };

  return (
    <section className="ecosystem-section-root">
      <div className="ecosystem-section">
        <div className="ecosystem-bg-details">
          <div className="eco-bg-line eco-bg-line-1"></div>
          <div className="eco-bg-line eco-bg-line-2"></div>
          <div className="eco-landmark-left"></div>
          <div className="eco-landmark-right"></div>
        </div>

        <div className="eco-top-content">
          <div className="eco-pill">
            <Handshake size={14} />
            <span>Ecosystem Alliances &amp; Innovation Network</span>
          </div>

          <h2 className="eco-main-heading">
            Direct Gateway to India’s Foremost{" "}
            <span className="highlight">Incubation &amp; Growth Hubs</span>
          </h2>

          <p className="eco-subtext">
            From government platforms to leading incubators, accelerators and
            investment partners — we connect you to the right ecosystem for
            funding, mentorship and growth.
          </p>

          <div className="eco-left-nav">
            <span>IDEAS</span>
            <span>FUNDING</span>
            <span>INCUBATION</span>
            <span>GROWTH</span>
          </div>

          <div className="eco-right-quote">
            Fueling Next Gen Enterprises.
            <br />
            Catalyzing India’s Growth
          </div>
        </div>

        <div className="eco-circles-container">
          {/* Connector 1 */}
          <div className="eco-connector eco-connector-1">
            <div className="eco-connector-arrow"></div>
            <div className="eco-connector-pill">
              POLICY SUPPORT
              <br />
              ENABLES INNOVATION
            </div>
          </div>

          {/* Connector 2 */}
          <div className="eco-connector eco-connector-2">
            <div className="eco-connector-arrow"></div>
            <div className="eco-connector-pill">
              MENTORSHIP
              <br />
              FUELS GROWTH
            </div>
          </div>

          <EcosystemOrbit data={govData} />
          <EcosystemOrbit data={iitData} />
          <EcosystemOrbit data={hubData} />
        </div>

        <ImpactStrip />

        <div className="eco-bottom-detail">
          <span className="eco-bottom-text">
            PARTNERSHIPS TODAY • STRONGER INDIA TOMORROW
          </span>
        </div>
      </div>
    </section>
  );
}

export default EcosystemHubsSection;
