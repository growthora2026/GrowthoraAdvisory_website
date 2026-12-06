"use client";

import { motion } from "motion/react";
import { ArrowRight, TrendingUp, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function HeroSection() {
  return (
    <section className="relative pt-24 pb-20 lg:pt-28 lg:pb-32 overflow-hidden flex items-center justify-center min-h-[85vh]">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-900/50 to-white -z-10" />
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-zinc-900 rounded-full blur-[120px] opacity-50 translate-x-1/3 -translate-y-1/4 -z-10" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-zinc-800 rounded-full blur-[100px] opacity-50 -translate-x-1/4 translate-y-1/4 -z-10" />

      <div className="container px-4 mx-auto max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-zinc-50 font-medium text-sm mb-6 shadow-sm border border-slate-900/20"
            >
              <Zap className="w-4 h-4 text-amber-500" />
              <span>India's #1 MSME Growth Partner</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-zinc-50 leading-[1.1] mb-6"
            >
              Scale Your <span className="text-zinc-50">Business</span> <br className="hidden md:block" /> Without Limits
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto lg:mx-0"
            >
              From collateral-free funding to seamless compliance and startup recognition. We provide the comprehensive support Indian MSMEs need to thrive.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
            >
              <Link
                href="/book-a-consultation"
                className="group relative px-8 py-4 bg-zinc-800 text-[#F1E9DF] rounded-full font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all overflow-hidden flex items-center gap-2"
              >
                <span className="relative z-10">Get Free Consultation</span>
                <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/services"
                className="px-8 py-4 bg-zinc-950 text-zinc-300 rounded-full font-semibold shadow-sm border border-zinc-800 hover:border-slate-900/30 hover:bg-white/5 transition-all"
              >
                Explore Services
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-10 flex items-center justify-center lg:justify-start gap-8 text-sm font-medium text-zinc-400"
            >
              <div className="flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-zinc-50" /> Trusted by 10k+</div>
              <div className="flex items-center gap-2"><TrendingUp className="w-5 h-5 text-zinc-50" /> ₹500Cr+ Funded</div>
            </motion.div>
          </div>

          {/* Stock Image Graphic */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 relative w-full max-w-lg lg:max-w-xl xl:max-w-2xl"
          >
            <div className="relative aspect-[4/3] w-full rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-4 border-white overflow-hidden group">
              <Image
                src="/images/hero-new.jpg"
                alt="Indian MSME professionals collaborating"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
                className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                priority
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>

              {/* Floating Success Badge */}
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.8, type: "spring", stiffness: 100, damping: 15 }}
                className="absolute bottom-6 left-6 right-6 md:right-auto md:w-64 bg-zinc-950/90 backdrop-blur-md rounded-2xl shadow-[0_20px_40px_-12px_rgba(0,0,0,0.15)] p-5 border border-white flex items-center gap-4 hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer"
              >
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                  <TrendingUp className="w-6 h-6 text-zinc-50" />
                </div>
                <div>
                  <div className="text-xl font-bold text-zinc-50">99%</div>
                  <div className="text-sm font-medium text-zinc-400">Success Rate</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

