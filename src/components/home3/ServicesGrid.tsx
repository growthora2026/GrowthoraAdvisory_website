"use client";

import { motion } from "motion/react";
import { Building2, FileText, Banknote, GraduationCap, Briefcase, Award } from "lucide-react";
import Link from "next/link";

import { SERVICES } from "@/lib/site";

const iconMap = [Banknote, Building2, Award, GraduationCap, FileText, Briefcase];
const colorMap = [
  "text-emerald-950 bg-emerald-50/80",
  "text-emerald-950 bg-emerald-50/80",
  "text-emerald-950 bg-emerald-50/80",
  "text-emerald-950 bg-emerald-50/80",
  "text-emerald-950 bg-emerald-50/80",
  "text-emerald-950 bg-emerald-50/80"
];

export function ServicesGrid() {
  // Use first 6 services to match the grid layout
  const displayServices = SERVICES.slice(0, 6).map((service, i) => ({
    ...service,
    icon: iconMap[i % iconMap.length],
    color: colorMap[i % colorMap.length],
    link: `/services/${service.slug}`
  }));

  return (
    <section className="py-24 relative overflow-hidden bg-slate-950">
      {/* Animated Abstract Background Elements */}
      <div className="absolute top-[-10%] left-[-5%] w-[40vw] h-[40vw] bg-emerald-50 rounded-full blur-[120px] opacity-80 pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] bg-emerald-50 rounded-full blur-[150px] opacity-60 pointer-events-none" />
      <div className="absolute top-[30%] right-[10%] w-[30vw] h-[30vw] bg-purple-900/50 rounded-full blur-[100px] opacity-50 pointer-events-none" />

      <div className="container px-4 mx-auto max-w-7xl relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-emerald-950 mb-6 tracking-tight font-display"
          >
            Everything You Need to <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-[#F1E9DF]">Grow</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-300/80 font-light"
          >
            End-to-end consulting, registration, and funding solutions under one roof. Designed for scale, built for speed.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {displayServices.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
            >
              <Link href={service.link} className="block h-full group outline-none">
                <div className="relative p-8 rounded-[2rem] bg-white/[0.03] backdrop-blur-xl border border-emerald-200 hover:bg-white/[0.08] hover:border-emerald-200 transition-all duration-500 h-full flex flex-col group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] overflow-hidden">
                  
                  {/* Subtle top glare effect */}
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-inner ${service.color}`}>
                    <service.icon className="w-7 h-7" strokeWidth={1.5} />
                  </div>
                  
                  <h3 className="text-xl font-bold text-emerald-950 mb-3 group-hover:text-purple-300 transition-colors duration-300 tracking-wide">
                    {service.title}
                  </h3>
                  
                  <p className="text-slate-400 flex-grow mb-8 font-light leading-relaxed group-hover:text-slate-300 transition-colors duration-300 line-clamp-3">
                    {service.description}
                  </p>
                  
                  <div className="text-emerald-950/60 font-medium text-sm flex items-center gap-2 group-hover:gap-3 group-hover:text-emerald-950 transition-all mt-auto uppercase tracking-wider">
                    Learn more <span className="text-lg leading-none">&rarr;</span>
                  </div>

                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

