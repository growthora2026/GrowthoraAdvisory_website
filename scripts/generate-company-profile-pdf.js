const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');

function getBase64(filePath) {
  try {
    if (fs.existsSync(filePath)) {
      const ext = path.extname(filePath).slice(1);
      const mime = ext === 'svg' ? 'image/svg+xml' : ext === 'jpg' ? 'image/jpeg' : `image/${ext}`;
      const data = fs.readFileSync(filePath).toString('base64');
      return `data:${mime};base64,${data}`;
    }
  } catch (e) {
    console.warn(`Could not load ${filePath}`);
  }
  return '';
}

const logoBase64 = getBase64(path.join(publicDir, 'logo.png'));
const logoMarkBase64 = getBase64(path.join(publicDir, 'logo-mark.png'));
const awardBase64 = getBase64(path.join(publicDir, 'award-photo.png'));
const awardRecogBase64 = getBase64(path.join(publicDir, 'recognition', 'recog.jpeg'));
const msmeLogoBase64 = getBase64(path.join(publicDir, 'logos', 'msme.png'));
const startupIndiaLogoBase64 = getBase64(path.join(publicDir, 'logos', 'startup-india.jpg'));
const isoLogoBase64 = getBase64(path.join(publicDir, 'logos', 'iso.jpg'));
const gemLogoBase64 = getBase64(path.join(publicDir, 'logos', 'gem.jpg'));

const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Growthora Advisory - Company Profile</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Outfit:wght@400;500;600;700;800;900&display=swap');

    @page {
      size: A4 portrait;
      margin: 0;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }

    body {
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background-color: #0F172A;
      color: #1E293B;
      font-size: 13px;
      line-height: 1.5;
    }

    .page {
      width: 210mm;
      height: 297mm;
      position: relative;
      overflow: hidden;
      page-break-after: always;
      display: flex;
      flex-direction: column;
      background: #FFFFFF;
    }

    .page:last-child {
      page-break-after: avoid;
    }

    /* PAGE 1: COVER PAGE */
    .cover-page {
      background: radial-gradient(circle at 85% 15%, #1E293B 0%, #0B132B 60%, #050B1A 100%);
      color: #FFFFFF;
      padding: 40px 48px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .glow-sphere {
      position: absolute;
      width: 450px;
      height: 450px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(249, 115, 22, 0.15) 0%, rgba(249, 115, 22, 0) 70%);
      top: -50px;
      right: -50px;
      pointer-events: none;
    }

    .glow-sphere-2 {
      position: absolute;
      width: 400px;
      height: 400px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(59, 130, 246, 0.12) 0%, rgba(59, 130, 246, 0) 70%);
      bottom: 50px;
      left: -80px;
      pointer-events: none;
    }

    .cover-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: relative;
      z-index: 2;
    }

    .logo-container {
      display: flex;
      align-items: center;
      gap: 14px;
    }

    .logo-img {
      height: 44px;
      object-fit: contain;
      filter: drop-shadow(0 2px 8px rgba(0,0,0,0.3));
    }

    .badge-year {
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.18);
      padding: 6px 16px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 2px;
      color: #F97316;
      text-transform: uppercase;
    }

    .cover-hero {
      position: relative;
      z-index: 2;
      margin-top: 20px;
    }

    .hero-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: linear-gradient(90deg, rgba(249, 115, 22, 0.2), rgba(249, 115, 22, 0.05));
      border-left: 3px solid #F97316;
      padding: 6px 14px;
      border-radius: 0 8px 8px 0;
      color: #FB923C;
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      margin-bottom: 20px;
    }

    .cover-title {
      font-family: 'Outfit', sans-serif;
      font-size: 42px;
      font-weight: 900;
      line-height: 1.12;
      letter-spacing: -0.5px;
      margin-bottom: 16px;
      color: #FFFFFF;
    }

    .cover-title span {
      background: linear-gradient(135deg, #FB923C 0%, #F97316 50%, #EA580C 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .cover-sub {
      font-size: 15px;
      line-height: 1.6;
      color: #94A3B8;
      max-width: 580px;
      font-weight: 400;
      margin-bottom: 28px;
    }

    .awards-strip {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 16px;
      padding: 16px 20px;
      backdrop-filter: blur(10px);
    }

    .award-card {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .award-icon-box {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      background: linear-gradient(135deg, rgba(249, 115, 22, 0.2), rgba(249, 115, 22, 0.05));
      border: 1px solid rgba(249, 115, 22, 0.3);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #F97316;
      font-size: 18px;
      flex-shrink: 0;
    }

    .award-name {
      font-weight: 700;
      font-size: 12px;
      color: #F8FAFC;
    }

    .award-subtitle {
      font-size: 10px;
      color: #94A3B8;
    }

    .cover-metrics {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 12px;
      position: relative;
      z-index: 2;
      margin-top: 24px;
    }

    .metric-card {
      background: rgba(15, 23, 42, 0.6);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 14px;
      padding: 16px 14px;
      text-align: center;
    }

    .metric-val {
      font-family: 'Outfit', sans-serif;
      font-size: 24px;
      font-weight: 800;
      color: #F97316;
      line-height: 1;
      margin-bottom: 6px;
    }

    .metric-lbl {
      font-size: 10.5px;
      color: #94A3B8;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .cover-footer {
      position: relative;
      z-index: 2;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      padding-top: 18px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 11px;
      color: #64748B;
    }

    .cover-footer strong {
      color: #CBD5E1;
    }

    /* INTERNAL PAGES COMMON HEADER & FOOTER */
    .page-inner {
      padding: 34px 40px;
      display: flex;
      flex-direction: column;
      height: 100%;
      justify-content: space-between;
    }

    .header-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 14px;
      border-bottom: 1.5px solid #E2E8F0;
      margin-bottom: 22px;
    }

    .header-bar .brand-wrap {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .header-bar img {
      height: 28px;
      object-fit: contain;
    }

    .header-tag {
      font-size: 10px;
      font-weight: 700;
      color: #64748B;
      letter-spacing: 1px;
      text-transform: uppercase;
    }

    .footer-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 12px;
      border-top: 1px solid #E2E8F0;
      font-size: 10px;
      color: #94A3B8;
      margin-top: auto;
    }

    .footer-bar span strong {
      color: #0F172A;
    }

    /* SECTION TITLE */
    .section-eyebrow {
      font-size: 10px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      color: #EA580C;
      margin-bottom: 4px;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .section-eyebrow::before {
      content: '';
      display: inline-block;
      width: 14px;
      height: 2.5px;
      background: #EA580C;
      border-radius: 2px;
    }

    .section-title {
      font-family: 'Outfit', sans-serif;
      font-size: 24px;
      font-weight: 800;
      color: #0F172A;
      line-height: 1.2;
      margin-bottom: 16px;
    }

    /* PAGE 2: ABOUT & PILLARS */
    .about-intro-grid {
      display: grid;
      grid-template-columns: 1.2fr 0.8fr;
      gap: 20px;
      margin-bottom: 22px;
    }

    .about-text-box {
      font-size: 12.5px;
      line-height: 1.65;
      color: #475569;
    }

    .about-text-box p + p {
      margin-top: 10px;
    }

    .vmv-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 10px;
    }

    .vmv-card {
      background: #F8FAFC;
      border-left: 3.5px solid #F97316;
      border-radius: 0 10px 10px 0;
      padding: 10px 14px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.03);
    }

    .vmv-title {
      font-weight: 800;
      font-size: 11.5px;
      color: #0F172A;
      margin-bottom: 3px;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .vmv-desc {
      font-size: 11px;
      color: #64748B;
      line-height: 1.45;
    }

    .pillars-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      margin-top: 6px;
    }

    .pillar-card {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 12px;
      padding: 14px;
      transition: all 0.2s ease;
      box-shadow: 0 2px 6px rgba(0,0,0,0.02);
    }

    .pillar-num {
      font-family: 'Outfit', sans-serif;
      font-size: 11px;
      font-weight: 800;
      color: #EA580C;
      background: #FFF7ED;
      padding: 2px 8px;
      border-radius: 6px;
      display: inline-block;
      margin-bottom: 8px;
    }

    .pillar-heading {
      font-weight: 700;
      font-size: 13px;
      color: #0F172A;
      margin-bottom: 6px;
    }

    .pillar-body {
      font-size: 11px;
      color: #64748B;
      line-height: 1.45;
    }

    .methodology-banner {
      background: linear-gradient(135deg, #0F172A 0%, #1E293B 100%);
      color: #FFFFFF;
      border-radius: 14px;
      padding: 16px 20px;
      margin-top: 18px;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 14px;
    }

    .step-item {
      position: relative;
    }

    .step-badge {
      font-size: 10px;
      font-weight: 800;
      color: #F97316;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 4px;
    }

    .step-name {
      font-size: 12px;
      font-weight: 700;
      color: #FFFFFF;
      margin-bottom: 3px;
    }

    .step-sub {
      font-size: 10.5px;
      color: #94A3B8;
      line-height: 1.35;
    }

    /* PAGE 3: FULL SPECTRUM SERVICES & GOVT SCHEMES */
    .services-grid-2col {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
      margin-bottom: 18px;
    }

    .service-block {
      background: #F8FAFC;
      border: 1px solid #E2E8F0;
      border-radius: 12px;
      padding: 14px 16px;
    }

    .service-block-header {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 8px;
    }

    .service-icon {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      background: #FFF7ED;
      color: #EA580C;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 13px;
      font-weight: 800;
      flex-shrink: 0;
    }

    .service-title {
      font-size: 13px;
      font-weight: 800;
      color: #0F172A;
    }

    .service-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
      margin-top: 6px;
    }

    .service-tag {
      background: #FFFFFF;
      border: 1px solid #CBD5E1;
      padding: 3px 8px;
      border-radius: 6px;
      font-size: 10px;
      font-weight: 600;
      color: #334155;
    }

    .schemes-container {
      background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%);
      border: 1.5px solid #F97316;
      border-radius: 14px;
      padding: 16px 20px;
      position: relative;
    }

    .schemes-title-badge {
      position: absolute;
      top: -12px;
      left: 20px;
      background: #F97316;
      color: #FFFFFF;
      font-size: 10px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 1px;
      padding: 3px 12px;
      border-radius: 999px;
    }

    .schemes-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 8px;
    }

    .schemes-table th {
      text-align: left;
      font-size: 10px;
      font-weight: 800;
      text-transform: uppercase;
      color: #64748B;
      padding: 6px 8px;
      border-bottom: 1.5px solid #E2E8F0;
    }

    .schemes-table td {
      font-size: 11px;
      padding: 7px 8px;
      border-bottom: 1px solid #F1F5F9;
      color: #334155;
    }

    .schemes-table tr:last-child td {
      border-bottom: none;
    }

    .scheme-pill {
      display: inline-block;
      font-weight: 700;
      color: #EA580C;
    }

    /* PAGE 4: WHY US, AWARDS, OFFICES & CONTACT */
    .why-us-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 12px;
      margin-bottom: 20px;
    }

    .why-card {
      background: #F8FAFC;
      border: 1px solid #E2E8F0;
      border-radius: 12px;
      padding: 12px 14px;
      text-align: left;
    }

    .why-card-icon {
      font-size: 16px;
      color: #EA580C;
      margin-bottom: 6px;
    }

    .why-card-title {
      font-size: 11.5px;
      font-weight: 800;
      color: #0F172A;
      margin-bottom: 4px;
    }

    .why-card-desc {
      font-size: 10px;
      color: #64748B;
      line-height: 1.4;
    }

    .awards-feature {
      background: #0B132B;
      color: #FFFFFF;
      border-radius: 14px;
      padding: 16px 20px;
      margin-bottom: 20px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 18px;
      align-items: center;
    }

    .award-feature-item {
      display: flex;
      gap: 14px;
      align-items: center;
    }

    .award-badge-lg {
      width: 46px;
      height: 46px;
      border-radius: 12px;
      background: linear-gradient(135deg, #F97316, #EA580C);
      color: #FFFFFF;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      flex-shrink: 0;
      box-shadow: 0 4px 12px rgba(249, 115, 22, 0.4);
    }

    .award-feat-title {
      font-size: 12.5px;
      font-weight: 800;
      color: #FFFFFF;
      margin-bottom: 2px;
    }

    .award-feat-desc {
      font-size: 10px;
      color: #94A3B8;
      line-height: 1.4;
    }

    .offices-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 10px;
      margin-bottom: 18px;
    }

    .office-card {
      background: #F8FAFC;
      border: 1px solid #E2E8F0;
      border-radius: 10px;
      padding: 12px;
    }

    .office-city {
      font-size: 12px;
      font-weight: 800;
      color: #0F172A;
      margin-bottom: 4px;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .office-city::before {
      content: '';
      display: inline-block;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #22C55E;
    }

    .office-address {
      font-size: 10px;
      color: #64748B;
      line-height: 1.4;
    }

    .contact-cta-box {
      background: linear-gradient(135deg, #FFF7ED 0%, #FFEDD5 100%);
      border: 1.5px solid #FDBA74;
      border-radius: 14px;
      padding: 16px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .cta-left h3 {
      font-family: 'Outfit', sans-serif;
      font-size: 16px;
      font-weight: 800;
      color: #9A3412;
      margin-bottom: 2px;
    }

    .cta-left p {
      font-size: 11px;
      color: #C2410C;
    }

    .cta-contacts {
      display: flex;
      gap: 20px;
    }

    .cta-contact-item {
      text-align: right;
    }

    .cta-contact-lbl {
      font-size: 9px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      color: #9A3412;
    }

    .cta-contact-val {
      font-size: 13px;
      font-weight: 800;
      color: #0F172A;
    }
  </style>
</head>
<body>

  <!-- PAGE 1: COVER PAGE -->
  <div class="page cover-page">
    <div class="glow-sphere"></div>
    <div class="glow-sphere-2"></div>

    <div class="cover-header">
      <div class="logo-container">
        ${logoBase64 ? `<img src="${logoBase64}" alt="Growthora" class="logo-img">` : `<div style="font-family: 'Outfit'; font-size: 28px; font-weight: 900; color: #FFF;">Growthora<span style="color: #F97316;">.</span></div>`}
      </div>
      <div class="badge-year">Corporate Profile 2026</div>
    </div>

    <div class="cover-hero">
      <div class="hero-eyebrow">
        <span>★</span> India's Premier MSME & Startup Advisory
      </div>
      <h1 class="cover-title">
        The One-Stop<br>
        <span>Growth Partner</span> For<br>
        Every Stage Of Business.
      </h1>
      <p class="cover-sub">
        Growthora Advisory Private Limited combines business incorporation, regulatory compliances, government subsidies & grant funding, ISO certifications, and enterprise scaling under one unified roof.
      </p>

      <div class="awards-strip">
        <div class="award-card">
          <div class="award-icon-box">🏆</div>
          <div>
            <div class="award-name">Global Business Leader Award 2026</div>
            <div class="award-subtitle">Excellence in Enterprise & MSME Advisory</div>
          </div>
        </div>
        <div class="award-card">
          <div class="award-icon-box">🎖️</div>
          <div>
            <div class="award-name">Rashtriya Udyog Ratna Puraskar 2026</div>
            <div class="award-subtitle">National Contribution to Startup India Ecosystem</div>
          </div>
        </div>
      </div>
    </div>

    <div>
      <div class="cover-metrics">
        <div class="metric-card">
          <div class="metric-val">2,170+</div>
          <div class="metric-lbl">Enterprises Empowered</div>
        </div>
        <div class="metric-card">
          <div class="metric-val">₹19 Cr+</div>
          <div class="metric-lbl">Funding Facilitated</div>
        </div>
        <div class="metric-card">
          <div class="metric-val">97%</div>
          <div class="metric-lbl">Success Rate</div>
        </div>
        <div class="metric-card">
          <div class="metric-val">12+</div>
          <div class="metric-lbl">Industry Sectors</div>
        </div>
      </div>

      <div class="cover-footer">
        <div><strong>Growthora Advisory Private Limited</strong> | CIN: Corporate Advisory Entity</div>
        <div>🌐 <strong>www.growthoraadvisory.com</strong> | 📞 <strong>+91 90054 27979</strong></div>
      </div>
    </div>
  </div>

  <!-- PAGE 2: ABOUT & 360° ECOSYSTEM -->
  <div class="page">
    <div class="page-inner">
      <div>
        <div class="header-bar">
          <div class="brand-wrap">
            ${logoBase64 ? `<img src="${logoBase64}" alt="Growthora">` : `<strong style="font-family: 'Outfit'; font-size: 18px; color: #0F172A;">Growthora Advisory</strong>`}
          </div>
          <div class="header-tag">About & Operational Framework</div>
        </div>

        <div class="section-eyebrow">Who We Are</div>
        <h2 class="section-title">Redefining Business Advisory for Modern Enterprises</h2>

        <div class="about-intro-grid">
          <div class="about-text-box">
            <p>
              <strong>Growthora Advisory Private Limited</strong> was founded on a singular conviction: businesses rarely fail due to a lack of ideas—they stall because of fragmented compliance, complex funding landscapes, and lack of strategic execution.
            </p>
            <p>
              We act as an institutional co-pilot for India's 8.84+ Crore MSMEs and ambitious startups. Rather than dealing with fragmented accountants, loan agents, and marketing agencies, Growthora brings <strong>strategy, compliance, debt/grant funding, and branding</strong> under one structured umbrella.
            </p>
          </div>

          <div class="vmv-grid">
            <div class="vmv-card">
              <div class="vmv-title">🎯 Our Mission</div>
              <div class="vmv-desc">Empowering entrepreneurs to build scalable, legally compliant, and financially robust enterprises that compete globally.</div>
            </div>
            <div class="vmv-card" style="border-left-color: #2563EB;">
              <div class="vmv-title" style="color: #2563EB;">👁️ Our Vision</div>
              <div class="vmv-desc">To be India's most trusted and outcome-driven growth ecosystem partner for MSMEs and emerging startups.</div>
            </div>
            <div class="vmv-card" style="border-left-color: #059669;">
              <div class="vmv-title" style="color: #059669;">💎 Core Values</div>
              <div class="vmv-desc">Absolute Transparency, Zero Hidden Costs, Uncompromising Integrity, and Relentless Speed of Execution.</div>
            </div>
          </div>
        </div>

        <div class="section-eyebrow">Our Core Ecosystem</div>
        <h2 class="section-title" style="font-size: 18px; margin-bottom: 12px;">360° Capabilities Across Every Growth Stage</h2>

        <div class="pillars-grid">
          <div class="pillar-card">
            <div class="pillar-num">01</div>
            <div class="pillar-heading">Company Formation</div>
            <div class="pillar-body">Pvt Ltd, LLP, OPC, Section 8, GST, Udyam MSME, and complete statutory incorporation with full post-setup compliance.</div>
          </div>
          <div class="pillar-card">
            <div class="pillar-num">02</div>
            <div class="pillar-heading">Finance & Capital</div>
            <div class="pillar-body">Collateral-free CGTMSE loans, MSME subsidies, Mudra, PMEGP, angel/VC pitch decks, and lender CMA project reports.</div>
          </div>
          <div class="pillar-card">
            <div class="pillar-num">03</div>
            <div class="pillar-heading">Certifications & Quality</div>
            <div class="pillar-body">ISO 9001/14001/27001, ZED Certification (Bronze/Silver/Gold), FSSAI, DUNS profile, and Startup India DPIIT recognition.</div>
          </div>
          <div class="pillar-card">
            <div class="pillar-num">04</div>
            <div class="pillar-heading">Legal & CA Advisory</div>
            <div class="pillar-body">Direct & Indirect tax planning, secretarial audits, contracts, compliance health checks, and litigation support.</div>
          </div>
          <div class="pillar-card">
            <div class="pillar-num">05</div>
            <div class="pillar-heading">IPO & Valuation</div>
            <div class="pillar-body">BSE SME / NSE Emerge listing readiness, corporate financial modeling, DCF valuations, and DRHP advisory.</div>
          </div>
          <div class="pillar-card">
            <div class="pillar-num">06</div>
            <div class="pillar-heading">Branding & Growth</div>
            <div class="pillar-body">Strategic market positioning, website development, performance marketing, and B2B growth funnels.</div>
          </div>
        </div>

        <div class="methodology-banner">
          <div class="step-item">
            <div class="step-badge">Stage 01</div>
            <div class="step-name">Eligibility Audit</div>
            <div class="step-sub">Analyze business structure & grant eligibility.</div>
          </div>
          <div class="step-item">
            <div class="step-badge">Stage 02</div>
            <div class="step-name">File Structuring</div>
            <div class="step-sub">Prepare bank-grade CMA, DPR & compliance files.</div>
          </div>
          <div class="step-item">
            <div class="step-badge">Stage 03</div>
            <div class="step-name">Liaison & Approval</div>
            <div class="step-sub">End-to-end follow-up with departments & lenders.</div>
          </div>
          <div class="step-item">
            <div class="step-badge">Stage 04</div>
            <div class="step-name">Scale & Expand</div>
            <div class="step-sub">Continuous growth advisory & renewal tracking.</div>
          </div>
        </div>
      </div>

      <div class="footer-bar">
        <span>Growthora Advisory Private Limited</span>
        <span>Page 02 / 04</span>
      </div>
    </div>
  </div>

  <!-- PAGE 3: SERVICES & GOVT SCHEMES SPECTRUM -->
  <div class="page">
    <div class="page-inner">
      <div>
        <div class="header-bar">
          <div class="brand-wrap">
            ${logoBase64 ? `<img src="${logoBase64}" alt="Growthora">` : `<strong style="font-family: 'Outfit'; font-size: 18px; color: #0F172A;">Growthora Advisory</strong>`}
          </div>
          <div class="header-tag">Services Spectrum & Scheme Advisory</div>
        </div>

        <div class="section-eyebrow">Comprehensive Solutions</div>
        <h2 class="section-title">End-to-End Enterprise Support Portfolio</h2>

        <div class="services-grid-2col">
          <div class="service-block">
            <div class="service-block-header">
              <div class="service-icon">📋</div>
              <div class="service-title">Registration & Corporate Setup</div>
            </div>
            <p style="font-size: 11px; color: #64748B; margin-bottom: 6px;">End-to-end statutory registrations structured correctly the first time to prevent banking and compliance hurdles.</p>
            <div class="service-tags">
              <span class="service-tag">Private Limited</span>
              <span class="service-tag">LLP / OPC</span>
              <span class="service-tag">GST Registration</span>
              <span class="service-tag">MSME Udyam</span>
              <span class="service-tag">GeM Portal</span>
              <span class="service-tag">Import Export Code (IEC)</span>
            </div>
          </div>

          <div class="service-block">
            <div class="service-block-header">
              <div class="service-icon">💰</div>
              <div class="service-title">Finance, Subsidies & Debt</div>
            </div>
            <p style="font-size: 11px; color: #64748B; margin-bottom: 6px;">Unlocking working capital, term loans, and government-backed subsidies with complete documentation support.</p>
            <div class="service-tags">
              <span class="service-tag">CGTMSE (Collateral-Free)</span>
              <span class="service-tag">PMEGP Subsidy</span>
              <span class="service-tag">Mudra Loans</span>
              <span class="service-tag">Project Reports (DPR)</span>
              <span class="service-tag">CMA Data Prep</span>
              <span class="service-tag">VC/Angel Pitch Decks</span>
            </div>
          </div>

          <div class="service-block">
            <div class="service-block-header">
              <div class="service-icon">🛡️</div>
              <div class="service-title">Certifications & Accreditations</div>
            </div>
            <p style="font-size: 11px; color: #64748B; margin-bottom: 6px;">Establishing credibility for government tenders, international buyers, and MSME subsidy eligibility.</p>
            <div class="service-tags">
              <span class="service-tag">ISO 9001 / 14001 / 27001</span>
              <span class="service-tag">ZED Certification</span>
              <span class="service-tag">FSSAI Central / State</span>
              <span class="service-tag">DPIIT Startup India</span>
              <span class="service-tag">DUNS & D&B Rating</span>
            </div>
          </div>

          <div class="service-block">
            <div class="service-block-header">
              <div class="service-icon">📈</div>
              <div class="service-title">SME IPO & Valuation Advisory</div>
            </div>
            <p style="font-size: 11px; color: #64748B; margin-bottom: 6px;">Preparing established MSMEs for capital markets listing, institutional fundraising, and enterprise valuation.</p>
            <div class="service-tags">
              <span class="service-tag">BSE SME / NSE Emerge</span>
              <span class="service-tag">DCF & Relative Valuation</span>
              <span class="service-tag">Financial Restructuring</span>
              <span class="service-tag">Due Diligence</span>
              <span class="service-tag">Growth Advisory</span>
            </div>
          </div>
        </div>

        <div class="schemes-container">
          <div class="schemes-title-badge">Govt Scheme Specialization</div>
          <table class="schemes-table">
            <thead>
              <tr>
                <th>Scheme Name</th>
                <th>Benefit / Coverage</th>
                <th>Target Eligibility</th>
                <th>Growthora Role</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><span class="scheme-pill">CGTMSE Scheme</span></td>
                <td>Collateral-free credit up to <strong>₹5 Crore</strong></td>
                <td>New & Existing Micro/Small units</td>
                <td>DPR, Bank liaison & sanction</td>
              </tr>
              <tr>
                <td><span class="scheme-pill">PMEGP Subsidy</span></td>
                <td><strong>15% - 35%</strong> Govt Capital Subsidy</td>
                <td>Manufacturing (₹50L) & Service (₹20L)</td>
                <td>Application, EDP & disbursement</td>
              </tr>
              <tr>
                <td><span class="scheme-pill">Startup India (SISFS)</span></td>
                <td>Grants up to <strong>₹20 Lakh</strong> + ₹50 Lakh debt</td>
                <td>DPIIT recognized innovative startups</td>
                <td>Incubator mapping & pitch prep</td>
              </tr>
              <tr>
                <td><span class="scheme-pill">MSME ZED Scheme</span></td>
                <td>Up to <strong>80% subsidy</strong> on certification</td>
                <td>Manufacturing MSMEs</td>
                <td>Assessment, audit prep & bronze/gold</td>
              </tr>
              <tr>
                <td><span class="scheme-pill">State Industrial Policies</span></td>
                <td>Capital subsidy, SGST reimbursement, power rebate</td>
                <td>Units in Gujarat, Rajasthan, Karnataka, etc.</td>
                <td>Scheme mapping & claim filing</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="footer-bar">
        <span>Growthora Advisory Private Limited</span>
        <span>Page 03 / 04</span>
      </div>
    </div>
  </div>

  <!-- PAGE 4: WHY US, RECOGNITION, OFFICES & CONTACT -->
  <div class="page">
    <div class="page-inner">
      <div>
        <div class="header-bar">
          <div class="brand-wrap">
            ${logoBase64 ? `<img src="${logoBase64}" alt="Growthora">` : `<strong style="font-family: 'Outfit'; font-size: 18px; color: #0F172A;">Growthora Advisory</strong>`}
          </div>
          <div class="header-tag">Why Choose Us & Nationwide Network</div>
        </div>

        <div class="section-eyebrow">The Growthora Advantage</div>
        <h2 class="section-title">Why Industry Leaders Choose Growthora</h2>

        <div class="why-us-grid">
          <div class="why-card">
            <div class="why-card-icon">⚡</div>
            <div class="why-card-title">Single Window Model</div>
            <div class="why-card-desc">No juggling between accountants, loan brokers, and lawyers. Full lifecycle under one team.</div>
          </div>
          <div class="why-card">
            <div class="why-card-icon">🔒</div>
            <div class="why-card-title">100% Confidentiality</div>
            <div class="why-card-desc">Institutional-grade data protection and strict non-disclosure for all proprietary financials.</div>
          </div>
          <div class="why-card">
            <div class="why-card-icon">💎</div>
            <div class="why-card-title">Transparent Pricing</div>
            <div class="why-card-desc">Fixed milestone-based structure with clear timelines and zero hidden surprise charges.</div>
          </div>
          <div class="why-card">
            <div class="why-card-icon">🎯</div>
            <div class="why-card-title">High Success Rate</div>
            <div class="why-card-desc">97% success in funding and scheme approvals backed by rigorous pre-submission audits.</div>
          </div>
        </div>

        <div class="awards-feature">
          <div class="award-feature-item">
            <div class="award-badge-lg">🏆</div>
            <div>
              <div class="award-feat-title">Global Business Leader Award 2026</div>
              <div class="award-feat-desc">Honored for exemplary contributions to MSME enablement and enterprise advisory across India.</div>
            </div>
          </div>
          <div class="award-feature-item">
            <div class="award-badge-lg" style="background: linear-gradient(135deg, #2563EB, #1D4ED8); box-shadow: 0 4px 12px rgba(37, 99, 235, 0.4);">🎖️</div>
            <div>
              <div class="award-feat-title">Rashtriya Udyog Ratna Puraskar 2026</div>
              <div class="award-feat-desc">Recognized for accelerating Make in India and Startup India initiatives nationwide.</div>
            </div>
          </div>
        </div>

        <div class="section-eyebrow">National Presence</div>
        <h2 class="section-title" style="font-size: 16px; margin-bottom: 10px;">Our Strategic Office Network</h2>

        <div class="offices-grid">
          <div class="office-card">
            <div class="office-city">Ahmedabad (HQ)</div>
            <div class="office-address">A-204, Empire Business Hub, Nr Shukan Mall, Science City Road, Sola, Ahmedabad 380060</div>
          </div>
          <div class="office-card">
            <div class="office-city">Jaipur</div>
            <div class="office-address">Plot No. 350 Ramkripa Tower, 3rd Floor, Himmat Nagar, Tonk Road, Jaipur 302015</div>
          </div>
          <div class="office-card">
            <div class="office-city">Bengaluru</div>
            <div class="office-address">MFAR Silver Line Tech Park, 3rd Floor, EPIP Zone, Whitefield, Bengaluru 560066</div>
          </div>
          <div class="office-card">
            <div class="office-city">Pune</div>
            <div class="office-address">Office No. 902, Maruti Millennium Tower, Baner, Pune, Maharashtra 411045</div>
          </div>
          <div class="office-card">
            <div class="office-city">Chennai</div>
            <div class="office-address">Workzen Business Centre, 73C, Secretariat Colony, Venkatapuram, Ambattur, Chennai 600053</div>
          </div>
        </div>

        <div class="contact-cta-box">
          <div class="cta-left">
            <h3>Ready to Scale Your Enterprise?</h3>
            <p>Schedule a confidential consultation with our senior advisory team today.</p>
          </div>
          <div class="cta-contacts">
            <div class="cta-contact-item">
              <div class="cta-contact-lbl">Direct Helpline</div>
              <div class="cta-contact-val">+91 90054 27979</div>
            </div>
            <div class="cta-contact-item">
              <div class="cta-contact-lbl">Email & Web</div>
              <div class="cta-contact-val">info@growthoraadvisory.com</div>
            </div>
          </div>
        </div>
      </div>

      <div class="footer-bar">
        <span>© 2026 Growthora Advisory Private Limited. All rights reserved.</span>
        <span>Page 04 / 04</span>
      </div>
    </div>
  </div>

</body>
</html>`;

const tempHtmlPath = path.join(__dirname, 'company-profile-temp.html');
const outputPdfPath = path.join(publicDir, 'company-profile.pdf');

fs.writeFileSync(tempHtmlPath, htmlContent, 'utf8');
console.log('Temporary HTML created at:', tempHtmlPath);

const chromePath = fs.existsSync('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe') 
  ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  : 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

console.log('Using browser binary:', chromePath);

try {
  const cmd = `"${chromePath}" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="${outputPdfPath}" "file:///${tempHtmlPath.replace(/\\\\/g, '/')}"`;
  console.log('Running command:', cmd);
  execSync(cmd, { stdio: 'inherit' });
  console.log('✅ PDF successfully generated at:', outputPdfPath);
  
  if (fs.existsSync(tempHtmlPath)) {
    fs.unlinkSync(tempHtmlPath);
  }
} catch (err) {
  console.error('Error generating PDF:', err);
  process.exit(1);
}
