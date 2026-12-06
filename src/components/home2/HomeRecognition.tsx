"use client";

import { motion } from "motion/react";
import { Target, ChevronLeft, ChevronRight, Award } from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";

const SLIDES = [
  { src: "/recognition/award.webp", alt: "Global Business Leader Award 2026" },
  { src: "/recognition/award2.webp", alt: "Rashtriya Udyog Ratna Puraskar 2026" },
  { src: "/recognition/recog.webp", alt: "Meeting Family of Dr. Ram Manohar Lohia" },
  { src: "/recognition/img_4.webp", alt: "Growthora recognised by Hon'ble Deputy Chief Minister" },
];

export function HomeRecognition() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % SLIDES.length);
  const prev = () => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 sm:py-24 relative overflow-hidden bg-white">

      {/* Background Graphics Image */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <Image
          src="/images/recognition-bg.jpg"
          alt="Abstract background"
          fill
          className="object-cover opacity-60 mix-blend-multiply"
          loading="lazy"
        />
      </div>

      <div className="container px-4 sm:px-6 mx-auto max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-12 sm:mb-16">

          {/* Left Side: Content */}
          <div className="pr-0 lg:pr-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-[2px] bg-orange-500"></span>
              <span className="text-orange-500 font-bold text-sm tracking-widest uppercase">Our Recognitions</span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-[3.25rem] font-bold text-[#0D1836] mb-6 sm:mb-8 leading-[1.1] tracking-tight">
              Empowering India's <br />
              Startup <span className="text-orange-500">&amp;</span> MSME <br />
              Ecosystem
            </h2>

            <div className="space-y-4 sm:space-y-6 text-slate-600 text-[15px] leading-[1.7] mb-8 sm:mb-10">
              <p>
                At Growthora, we are committed to helping startups and MSMEs grow through strategic consulting, business development, investment readiness, and market expansion.
              </p>
              <p>
                Our leadership had the privilege of meeting the Faimly of Ram Manohar Lohia, where we discussed strengthening India's startup ecosystem, supporting entrepreneurs, and creating sustainable opportunities for innovation and growth.
              </p>
              <p>
                Inspired by the vision of a self-reliant India and aligned with the objectives of Make in India, Growthora is dedicated to empowering businesses, generating employment, and contributing to India's economic progress.
              </p>
            </div>

            {/* Mission Box */}
            <div className="bg-[#FFF8F3] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start gap-4 sm:gap-5">
              <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center shrink-0 shadow-sm sm:mt-1">
                <Target className="w-6 h-6 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <h4 className="text-orange-600 font-bold text-base mb-1">Our Mission:</h4>
                <p className="text-[#0D1836] font-bold text-[15px] sm:text-base leading-snug">
                  Empowering Entrepreneurs. Strengthening MSMEs.<br className="hidden sm:block" />
                  Building the Future of India. <span className="text-orange-500 text-sm">IN</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Side: Carousel */}
          <div className="relative mt-8 lg:mt-0 pl-0 lg:pl-12 py-4 sm:py-8">
            {/* Decorative Dots Pattern */}
            <div className="absolute top-0 right-4 sm:right-10 w-20 h-20 sm:w-24 sm:h-24 bg-[radial-gradient(#f97316_2px,transparent_2px)] [background-size:12px_12px] opacity-30 sm:opacity-40"></div>
            <div className="absolute bottom-0 right-0 w-20 h-20 sm:w-24 sm:h-24 bg-[radial-gradient(#f97316_2px,transparent_2px)] [background-size:12px_12px] opacity-30 sm:opacity-40"></div>

            {/* Main Image Container */}
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/12]">

              {/* Solid Orange Offset Shadow Box */}
              <div className="absolute top-4 left-4 sm:top-6 sm:left-6 w-full h-full bg-[#EA762A] rounded-2xl sm:rounded-3xl z-0"></div>

              {/* The Image Itself */}
              <div className="absolute inset-0 z-10 bg-white rounded-2xl sm:rounded-3xl shadow-xl overflow-hidden border-2 sm:border-4 border-white">
                {SLIDES.map((slide, i) => (
                  <div
                    key={slide.src}
                    className="absolute inset-0 transition-opacity duration-700"
                    style={{ opacity: i === index ? 1 : 0, zIndex: i === index ? 10 : 0 }}
                  >
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      fill
                      className="object-cover p-1 sm:p-2"
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 500px, 550px"
                    />
                  </div>
                ))}
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={prev}
                aria-label="Previous recognition slide"
                className="absolute left-2 sm:left-0 top-1/2 -translate-y-1/2 sm:-translate-x-1/2 w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-white shadow-xl flex items-center justify-center z-20 text-orange-500 hover:scale-105 transition-transform focus:outline-none border border-slate-100"
              >
                <ChevronLeft className="w-5 h-5 sm:w-7 sm:h-7" strokeWidth={2.5} />
              </button>

              <button
                onClick={next}
                aria-label="Next recognition slide"
                className="absolute right-2 sm:right-0 top-1/2 -translate-y-1/2 sm:translate-x-[18px] w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-white shadow-xl flex items-center justify-center z-20 text-orange-500 hover:scale-105 transition-transform focus:outline-none border border-slate-100"
              >
                <ChevronRight className="w-5 h-5 sm:w-7 sm:h-7" strokeWidth={2.5} />
              </button>

              {/* Dots */}
              <div className="absolute -bottom-8 sm:-bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2">
                {SLIDES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${i === index ? 'w-6 sm:w-8 bg-orange-500' : 'w-1.5 sm:w-2 bg-orange-200 hover:bg-orange-300'}`}
                  />
                ))}
              </div>
            </div>

            {/* Recognized By Strip - Directly under Carousel */}
            <div className="bg-[#FCFCFC] rounded-2xl px-5 py-5 sm:px-6 shadow-sm border border-slate-100 flex flex-col xl:flex-row items-center justify-between gap-5 sm:gap-6 w-full mt-14 sm:mt-16 relative z-10">
              <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left">
                <div className="w-10 h-10 flex items-center justify-center shrink-0">
                  <Award className="w-8 h-8 text-orange-500" strokeWidth={1.5} />
                </div>
                <div className="text-[15px] font-bold text-[#0D1836] tracking-wide whitespace-nowrap">Recognized By</div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 opacity-90">
                <Image src="/logos/startup-india.webp" alt="Startup India" width={80} height={32} className="h-7 sm:h-8 w-auto object-contain mix-blend-multiply rounded-md" />
                <Image src="/logos/msme.webp" alt="MSME" width={80} height={32} className="h-7 sm:h-8 w-auto object-contain mix-blend-multiply rounded-md" />
                <Image src="/logos/iso.webp" alt="ISO 9001:2015" width={80} height={32} className="h-7 sm:h-8 w-auto object-contain mix-blend-multiply rounded-md" />
                <Image src="/logos/gem.webp" alt="GeM" width={80} height={32} className="h-7 sm:h-8 w-auto object-contain mix-blend-multiply rounded-md" />
                <Image src="/logos/digital-india.webp" alt="Digital India" width={80} height={32} className="h-7 sm:h-8 w-auto object-contain mix-blend-multiply rounded-md" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Full Width Award Text Box */}
        <div className="mt-8 lg:mt-12 w-full">
          <div className="bg-white rounded-2xl px-6 py-6 sm:px-8 sm:py-7 shadow-sm border border-slate-100 relative overflow-hidden flex items-center w-full">
            {/* Skyline Pattern Graphic Background */}
            <div className="absolute bottom-0 right-0 w-[80%] sm:w-[50%] h-[120%] opacity-[0.15] sm:opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(ellipse at bottom right, #f97316 0%, transparent 70%)' }}>
              {/* Abstract skyline shapes built with CSS for the subtle city effect */}
              <div className="absolute bottom-0 right-4 sm:right-8 w-6 h-12 border-t border-l border-r border-orange-500 rounded-t-sm" />
              <div className="absolute bottom-0 right-12 sm:right-16 w-10 h-24 border-t border-l border-r border-orange-500 rounded-t-lg" />
              <div className="absolute bottom-0 right-24 sm:right-28 w-14 h-16 border-t border-l border-r border-orange-500 rounded-t-[1.5rem]" />
              <div className="absolute bottom-0 right-40 sm:right-44 w-8 h-12 border-t border-l border-r border-orange-500 rounded-t-sm" />
              <div className="absolute bottom-0 hidden sm:block right-56 w-5 h-8 border-t border-l border-r border-orange-500 rounded-t-sm" />
              <div className="absolute bottom-0 hidden sm:block right-64 w-6 h-20 border-t border-l border-r border-orange-500 rounded-t-full" />

              <div className="absolute bottom-0 hidden lg:block right-80 w-12 h-16 border-t border-l border-r border-orange-500 rounded-t-sm" />
              <div className="absolute bottom-0 hidden lg:block right-96 w-8 h-10 border-t border-l border-r border-orange-500 rounded-t-sm" />
            </div>

            <p className="text-[13.5px] sm:text-[15px] font-medium text-slate-700 leading-relaxed max-w-full md:max-w-[85%] relative z-10 text-left">
              Growthora Advisory Private Limited is proud to be recognized with the <strong className="text-orange-600">Global Business Leader Award 2026</strong> and the <strong className="text-orange-600">Rashtriya Udyog Ratna Puraskar 2026</strong> for strengthening India's Startup and MSME ecosystem - empowering entrepreneurs in line with the goals of Make in India.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
