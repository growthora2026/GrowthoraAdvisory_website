"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { useRef } from "react";

import Image from "next/image";

export type BlogItem = {
  title: string;
  slug: string;
  category: string;
  summary?: string;
  datePublished: string;
  bannerImage?: { url: string; alt?: string };
};

export function BlogCarousel({ blogs = [] }: { blogs?: BlogItem[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = direction === 'left' ? -400 : 400;
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24 bg-[#FAFAFA] border-t border-slate-100">
      <div className="container px-4 mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-emerald-950 mb-4"
            >
              Latest Insights & <span className="text-emerald-950">Strategies</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-emerald-800"
            >
              Actionable advice on funding, compliance, and growth from our experts.
            </motion.p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4"
          >
            <button 
              onClick={() => scroll('left')}
              className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-emerald-800 hover:bg-emerald-50/10 hover:text-emerald-950 hover:border-emerald-950/30 transition-colors"
              aria-label="Scroll left"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-emerald-800 hover:bg-emerald-50/10 hover:text-emerald-950 hover:border-emerald-950/30 transition-colors"
              aria-label="Scroll right"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>

        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {blogs.map((blog, index) => {
            const formattedDate = new Date(blog.datePublished).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric"
            });
            return (
              <motion.div 
                key={blog.slug || index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="w-[85vw] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] flex-shrink-0 snap-start bg-white rounded-3xl border border-slate-100 overflow-hidden group hover:shadow-xl hover:shadow-orange-500/5 transition-all duration-300 flex flex-col"
              >
                <div className={`h-64 w-full bg-slate-100 relative overflow-hidden`}>
                  {blog.bannerImage?.url && (
                    <Image
                      src={blog.bannerImage.url}
                      alt={blog.bannerImage.alt || blog.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/20 to-transparent"></div>
                  {blog.category && (
                    <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-emerald-950 tracking-wide">
                      {blog.category}
                    </div>
                  )}
                </div>
                
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-3 text-xs text-emerald-700 mb-4 font-medium">
                    <span>{formattedDate}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                    <span>5 min read</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-emerald-950 mb-4 group-hover:text-emerald-950 transition-colors line-clamp-2">
                    {blog.title}
                  </h3>
                  
                  <div className="mt-auto pt-4 border-t border-slate-100">
                    <Link href={`/blog/${blog.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-950 group-hover:text-emerald-950 transition-colors">
                      Read Article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

