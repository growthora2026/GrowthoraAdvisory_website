"use client";

import { motion } from "motion/react";
import { Star, Play, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const VIDEO_TESTIMONIALS = [
  {
    name: "Rajat Agarwal",
    role: "CEO, TechMudra Solutions",
    quote: "Growthora's team is highly professional and helped us in every step. Their support in getting funding was outstanding.",
    image: "/images/testimonials/avatar-1.jpg",
    videoThumbnail: "/images/hero-stock.jpg",
  },
  {
    name: "Anjali Verma",
    role: "Founder, GreenTech",
    quote: "Best consultancy for startups! They made the whole process simple and hassle-free.",
    image: "/images/testimonials/avatar-2.jpg",
    videoThumbnail: "/images/hero-stock.jpg",
  },
  {
    name: "Sandeep Rao",
    role: "Director, BuildEasy",
    quote: "Their knowledge in government schemes is exceptional. Truly a growth partner!",
    image: "/images/testimonials/avatar-3.jpg",
    videoThumbnail: "/images/hero-stock.jpg",
  },
  {
    name: "Meera Iyer",
    role: "Founder, HealthPlus",
    quote: "We got our MSME registration in just a few days. Very reliable and responsive team.",
    image: "/images/testimonials/avatar-4.jpg",
    videoThumbnail: "/images/hero-stock.jpg",
  }
];

export function ClientTestimonials() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="container px-4 mx-auto max-w-7xl relative z-10">

        {/* Header Section */}
        <div className="mb-12">
          <div className="text-orange-500 font-bold text-sm tracking-wider uppercase mb-3 flex items-center gap-2">
            <span className="w-8 h-[2px] bg-orange-500"></span>
            Client Testimonials
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            What Our <span className="text-blue-600">Clients</span> Say
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Arrows */}
          <div className="absolute top-1/2 -left-4 md:-left-6 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-md border border-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-900 hover:scale-110 transition-all cursor-pointer z-10 hidden sm:flex">
            <ChevronLeft className="w-5 h-5" />
          </div>
          <div className="absolute top-1/2 -right-4 md:-right-6 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-md border border-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-900 hover:scale-110 transition-all cursor-pointer z-10 hidden sm:flex">
            <ChevronRight className="w-5 h-5" />
          </div>

          <div className="flex overflow-x-auto gap-6 pb-8 snap-x hide-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
            {VIDEO_TESTIMONIALS.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                className="snap-center shrink-0 w-[300px] md:w-[350px] bg-white rounded-2xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col p-6"
              >
                <div className="flex gap-4 items-center mb-6">
                  {/* Video Thumbnail (Circle or rounded square) */}
                  <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0 group cursor-pointer border-2 border-slate-100">
                    <Image
                      src={testimonial.videoThumbnail}
                      alt="Video thumbnail"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-6 h-6 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center">
                        <Play className="w-3 h-3 text-white fill-white ml-0.5" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900 text-base">{testimonial.name}</h3>
                    <p className="text-xs text-slate-500 mb-1">{testimonial.role}</p>
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="w-3 h-3 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-600 italic flex-grow leading-relaxed">
                  "{testimonial.quote}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
