"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { Star } from "lucide-react";

import { TESTIMONIALS } from "@/lib/site";

export function GoogleReviews() {
  return (
    <section className="py-20 bg-white overflow-hidden border-t border-emerald-50">
      <div className="container px-4 mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-bold text-emerald-950 mb-2 flex items-center gap-3"
            >
              {/* Google G Logo SVG */}
              <svg className="w-8 h-8" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Google Reviews
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-emerald-800"
            >
              Rated 4.9/5 by 500+ MSMEs across India
            </motion.p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mt-4 md:mt-0"
          >
            <Link
              href="/success-stories"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-700 border border-emerald-200 hover:bg-emerald-600 hover:text-white transition-all shadow-xs"
            >
              <span>Watch Client Stories →</span>
            </Link>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-6 h-6 fill-amber-400 text-amber-400" />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Auto-scrolling reviews wrapper */}
        <div className="relative w-full overflow-hidden flex -mx-4">
          <motion.div
            animate={{ x: [0, -1032] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
            className="flex gap-6 px-4"
          >
            {[...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS].map((review, index) => (
              <div key={index} className="w-80 flex-shrink-0 bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:shadow-lg transition-shadow cursor-default">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 mb-6 text-sm italic">"{review.quote}"</p>
                <div>
                  <h4 className="font-bold text-emerald-950 text-sm">{review.name}</h4>
                  <p className="text-xs text-emerald-700">{review.role}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

