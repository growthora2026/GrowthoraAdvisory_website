"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowRight, Target, Users, Award } from "lucide-react";

export function CompanyIntro() {
  return (
    <section className="py-24 bg-zinc-950 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-zinc-900/50 -skew-x-12 translate-x-20 -z-10" />
      
      <div className="container px-4 mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="flex-1 lg:pr-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-zinc-50 mb-4"
            >
              <span className="w-8 h-px bg-zinc-800"></span>
              About Growthora
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-zinc-50 mb-6 leading-tight"
            >
              We don't just advise. <br/> We <span className="text-zinc-50">Execute.</span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-zinc-400 mb-8"
            >
              For over a decade, Growthora has been the silent engine behind India's most ambitious MSMEs and startups. We bring funding, compliance, branding, and strategy under one roof so you can focus on what matters: growth.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Link
                href="/about"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-zinc-800 text-[#F1E9DF] rounded-full font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
              >
                Learn More About Us
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>

          <div className="flex-1 w-full max-w-lg lg:max-w-none">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: Target, title: "Eligibility First", desc: "No false promises. We assess before we commit." },
                { icon: Users, title: "One Dedicated Team", desc: "No hand-offs. A single point of contact for all your needs." },
                { icon: Award, title: "Outcome Driven", desc: "We are accountable for the outcome, not just the advice." },
                { icon: Target, title: "Transparent Pricing", desc: "Clear fees with no hidden surprises." }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + (i * 0.1) }}
                  className="bg-slate-50 p-6 rounded-2xl border border-zinc-800 hover:border-slate-900/30 hover:bg-white/5 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 cursor-pointer"
                >
                  <div className="w-12 h-12 bg-zinc-950 rounded-xl shadow-sm border border-zinc-800 flex items-center justify-center mb-4 text-zinc-50">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-zinc-50 mb-2">{item.title}</h3>
                  <p className="text-sm text-zinc-400">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}

