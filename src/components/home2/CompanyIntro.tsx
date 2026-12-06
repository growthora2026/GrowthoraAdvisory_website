"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowRight, Target, Eye, Gem, ShieldCheck, CheckCircle2, Download } from "lucide-react";
import Image from "next/image";

export function CompanyIntro() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="container px-4 mx-auto max-w-7xl">
        <div className="flex flex-col gap-12">

          {/* Top Section - Image and Text */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left Column - Image with Mission */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative rounded-2xl overflow-hidden shadow-lg w-full"
            >
              <Image
                src="/images/growthora-office-new.webp"
                alt="Growthora Office"
                width={1200}
                height={800}
                sizes="(max-width: 1024px) 100vw, 592px"
                loading="lazy"
                className="w-full h-auto object-contain bg-slate-50"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/10 to-transparent"></div>

              <div className="hidden md:block absolute bottom-0 left-0 right-0 p-6 bg-slate-900/90 backdrop-blur-sm m-4 rounded-xl border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0 border border-white/20">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-white font-bold text-sm mb-1">Our Mission</div>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      Empowering entrepreneurs and businesses to grow, compete and succeed globally.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column - Text Content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col justify-center"
            >
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <div className="text-orange-500 font-bold text-sm tracking-wider uppercase flex items-center gap-2">
                <span className="w-8 h-[2px] bg-orange-500"></span>
                About Growthora
              </div>
            </div>

              <h2 className="text-3xl md:text-3xl lg:text-4xl font-bold text-slate-900 mb-6 leading-tight">
                Empowering India's Startups & <span className="text-slate-900">MSMEs to Grow and Scale</span>
              </h2>

              <p className="text-slate-600 mb-8 text-lg font-medium leading-relaxed max-w-xl">
                Growthora Advisory Private Limited is a leading business consulting firm providing expert services in business registration, compliance, funding, branding, and government schemes.
              </p>

              <ul className="space-y-4 mb-10">
                {[
                  "One roof for all business needs.",
                  "Expert team with deep domain knowledge.",
                  "Transparent process with 100% confidentiality.",
                  "Result-driven approach with end-to-end support."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-lg">
                    <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row items-center gap-6">
                <a
                  href="/company-profile.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-orange-500 text-white rounded-full font-bold shadow-[0_4px_14px_rgba(249,115,22,0.3)] hover:shadow-[0_6px_20px_rgba(249,115,22,0.4)] hover:-translate-y-0.5 transition-all w-full sm:w-auto"
                >
                  <Download className="w-5 h-5" />
                  Download Company Profile
                </a>
                <Link href="/contact" className="text-blue-600 font-bold flex items-center gap-1 hover:text-blue-800 transition-colors text-lg">
                  Contact Us <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Bottom Row - Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-slate-100">
            {[
              { icon: Eye, title: "Vision", desc: "To be India's most trusted growth partner for businesses.", color: "text-blue-600", bg: "bg-blue-50" },
              { icon: Gem, title: "Values", desc: "Integrity, Transparency, Excellence & Commitment.", color: "text-orange-600", bg: "bg-orange-50" },
              { icon: ShieldCheck, title: "Why Choose Us?", desc: "Affordable, Fast, Reliable and Always By Your Side.", color: "text-red-500", bg: "bg-red-50" }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + (i * 0.1) }}
                className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 flex items-start gap-5"
              >
                <div className={`w-14 h-14 rounded-full ${item.bg} flex items-center justify-center shrink-0`}>
                  <item.icon className={`w-7 h-7 ${item.color}`} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2">{item.title}</h3>
                  <p className="text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

