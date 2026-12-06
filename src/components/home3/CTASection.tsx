"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 bg-white">
      <div className="container px-4 mx-auto max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-purple-600 to-fuchsia-700 rounded-[2rem] p-12 md:p-16 text-center relative overflow-hidden shadow-[0_20px_50px_rgba(37,99,235,0.2)]"
        >
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-100 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-fuchsia-400/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-emerald-950 mb-6">
              Ready to Accelerate Your Growth?
            </h2>
            <p className="text-emerald-100 text-lg md:text-xl max-w-2xl mx-auto mb-10">
              Join thousands of successful MSMEs who trust Growthora to handle their funding, compliance, and strategy.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/book-a-consultation"
                className="px-8 py-4 bg-white text-purple-700 rounded-xl font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-2"
              >
                Book Free Consultation <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 bg-purple-700/50 text-emerald-950 rounded-xl font-semibold border border-teal-500 hover:bg-purple-700 transition-colors"
              >
                Contact Sales
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

