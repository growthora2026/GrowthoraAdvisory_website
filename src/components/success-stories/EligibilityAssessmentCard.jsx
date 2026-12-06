'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, CheckCircle2, Sparkles, ShieldCheck } from 'lucide-react';

export default function EligibilityAssessmentCard({ onOpenConsultation }) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    businessName: '',
    entityType: 'Private Limited',
    sector: 'Manufacturing',
    fundingPurpose: 'Working Capital / Expansion',
    annualTurnover: '1-5 Cr',
    phone: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      router.push('/check-your-elegibality');
    }, 900);
  };

  return (
    <div className="ss-elig-form-wrapper">
      <div className="ss-elig-card">
        {/* 30-min Free Badge */}
        <div className="ss-form-badge" aria-hidden="true">
          <b>30</b>
          <span>
            Min Free
            <br />
            Consult
          </span>
        </div>

        {/* Header */}
        <div className="ss-elig-card-header">
          <h3 className="ss-elig-form-title">Check Your Business Eligibility</h3>
          <p className="ss-elig-form-desc">
            Find the right government funding scheme, subsidy, or compliance pathway for your business.
          </p>
        </div>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '36px 16px' }}>
            <div
              style={{
                display: 'inline-flex',
                padding: '12px',
                background: 'rgba(242, 101, 34, 0.1)',
                borderRadius: '50%',
                marginBottom: '16px',
              }}
            >
              <CheckCircle2 size={44} color="#F26522" />
            </div>
            <h4
              style={{
                fontSize: '18px',
                fontWeight: 700,
                color: '#2D1538',
                marginBottom: '8px',
              }}
            >
              Preparing Your Eligibility Engine...
            </h4>
            <p style={{ fontSize: '13px', color: '#666', marginBottom: '18px' }}>
              Redirecting you to the comprehensive scheme matcher.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="ss-form-grid">
              <div className="ss-form-field">
                <label className="ss-form-label">
                  Business Name <span className="ss-required-mark">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Apex Industries"
                  value={formData.businessName}
                  onChange={(e) =>
                    setFormData({ ...formData, businessName: e.target.value })
                  }
                />
              </div>

              <div className="ss-form-field">
                <label className="ss-form-label">
                  Entity Type <span className="ss-required-mark">*</span>
                </label>
                <div className="ss-select-wrap">
                  <select
                    value={formData.entityType}
                    onChange={(e) =>
                      setFormData({ ...formData, entityType: e.target.value })
                    }
                  >
                    <option value="Private Limited">Private Limited</option>
                    <option value="LLP">LLP</option>
                    <option value="Partnership">Partnership</option>
                    <option value="Proprietorship">Proprietorship</option>
                    <option value="Startup">Early-Stage Startup</option>
                  </select>
                </div>
              </div>

              <div className="ss-form-field">
                <label className="ss-form-label">
                  Primary Sector <span className="ss-required-mark">*</span>
                </label>
                <div className="ss-select-wrap">
                  <select
                    value={formData.sector}
                    onChange={(e) =>
                      setFormData({ ...formData, sector: e.target.value })
                    }
                  >
                    <option value="Manufacturing">Manufacturing &amp; Engineering</option>
                    <option value="IT & Tech">IT, Tech &amp; SaaS</option>
                    <option value="Agri & Food">Agri &amp; Food Processing</option>
                    <option value="Healthcare">Healthcare &amp; Pharma</option>
                    <option value="Trading">Trading &amp; Retail</option>
                    <option value="Other">Other Services</option>
                  </select>
                </div>
              </div>

              <div className="ss-form-field">
                <label className="ss-form-label">
                  Annual Turnover <span className="ss-required-mark">*</span>
                </label>
                <div className="ss-select-wrap">
                  <select
                    value={formData.annualTurnover}
                    onChange={(e) =>
                      setFormData({ ...formData, annualTurnover: e.target.value })
                    }
                  >
                    <option value="Pre-revenue">Pre-Revenue (Startup)</option>
                    <option value="Under 1 Cr">Under ₹1 Crore</option>
                    <option value="1-5 Cr">₹1 Crore - ₹5 Crore</option>
                    <option value="5-25 Cr">₹5 Crore - ₹25 Crore</option>
                    <option value="25 Cr+">₹25 Crore+</option>
                  </select>
                </div>
              </div>

              <div className="ss-form-field ss-grid-full">
                <label className="ss-form-label">
                  Mobile Number (for report delivery) <span className="ss-required-mark">*</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="10-digit mobile number"
                  pattern="[6-9][0-9]{9}"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="ss-form-actions">
              <button
                type="button"
                className="ss-btn-back"
                onClick={onOpenConsultation}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#70278D',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                Talk to Advisor Instead
              </button>
              <button
                type="submit"
                className="ss-hero-btn-primary"
                style={{ padding: '12px 24px', fontSize: '14px', borderRadius: '10px' }}
              >
                <span>Run Eligibility Match</span>
                <ArrowRight size={16} />
              </button>
            </div>

            <div
              style={{
                marginTop: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '16px',
                fontSize: '11px',
                color: '#777',
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <ShieldCheck size={14} color="#16A34A" /> 100% Free &amp; Confidential
              </span>
              <span>•</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Sparkles size={14} color="#F26522" /> 100+ Schemes Mapped
              </span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
