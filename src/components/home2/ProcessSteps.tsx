"use client";

import React from "react";
import { motion } from "motion/react";
import { MessageSquareText, FileCheck2, ClipboardList, CheckCircle, HeadphonesIcon } from "lucide-react";

const PROCESS_STEPS = [
  {
    id: "01",
    icon: MessageSquareText,
    title: "Consultation",
    desc: "We understand your business and needs",
    color: "green",
    theme: "bg-green-50/50 border-green-100 text-green-600",
    numColor: "text-green-700"
  },
  {
    id: "02",
    icon: FileCheck2,
    title: "Documentation",
    desc: "We prepare and verify all documents",
    color: "red",
    theme: "bg-red-50/50 border-red-100 text-red-500",
    numColor: "text-orange-500" // as seen in image
  },
  {
    id: "03",
    icon: ClipboardList,
    title: "Application",
    desc: "We file the application with accuracy",
    color: "orange",
    theme: "bg-orange-50/50 border-orange-100 text-orange-500",
    numColor: "text-slate-800"
  },
  {
    id: "04",
    icon: CheckCircle,
    title: "Approval",
    desc: "We follow-up and get approvals",
    color: "orange",
    theme: "bg-orange-50/50 border-orange-100 text-orange-500",
    numColor: "text-slate-800"
  },
  {
    id: "05",
    icon: HeadphonesIcon,
    title: "Support",
    desc: "We provide ongoing support and guidance",
    color: "blue",
    theme: "bg-blue-50/50 border-blue-100 text-blue-600",
    numColor: "text-slate-800"
  }
];

export function ProcessSteps() {
  return (
    <section className="py-20 bg-white relative overflow-hidden border-t border-slate-100">
      {/* Dynamic Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none z-0"></div>

      <div className="container px-4 mx-auto max-w-7xl relative z-10">

        {/* Header */}
        <div className="mb-16">
          <div className="text-orange-500 font-bold text-sm tracking-wider uppercase mb-3 flex items-center gap-2">
            Our Process
            <span className="flex-1 max-w-[200px] h-[1px] bg-slate-200 ml-4 hidden sm:block"></span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0D1836] tracking-tight">
            From Consultation to Success &ndash; Simple & Transparent
          </h2>
        </div>

        {/* Process Flow */}
        {/* Process Flow */}
        <div className="relative mt-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.2
                }
              }
            }}
            className="flex flex-col lg:flex-row justify-between items-start lg:items-center w-full relative z-10 gap-8 lg:gap-0"
          >
            {PROCESS_STEPS.map((step, index) => (
              <React.Fragment key={step.id}>
                <motion.div
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 100, duration: 0.6 } }
                  }}
                  className="flex flex-row bg-transparent items-center gap-2 lg:gap-3  lg:bg-transparent min-w-[180px] shrink lg:shrink-0"
                >
                  {/* Icon Circle */}
                  <div className={`w-14 h-14 lg:w-16 lg:h-16 rounded-full border-[3px] ${step.theme} flex items-center justify-center shrink-0 bg-white shadow-sm hover:scale-105 transition-transform duration-300`}>
                    <div className={`w-9 h-9 lg:w-10 lg:h-10 rounded-full ${step.theme.split(' ')[0]} flex items-center justify-center`}>
                      <step.icon strokeWidth={2} className={`w-4 h-4 lg:w-5 lg:h-5 ${step.theme.split(' ')[2]}`} />
                    </div>
                  </div>

                  {/* Number & Text */}
                  <div className="flex items-start gap-1.5 lg:gap-2 pr-1">
                    <div className={`text-xl lg:text-2xl font-black ${step.numColor} leading-none mt-0.5`}>{step.id}</div>
                    <div>
                      <h3 className="font-bold text-[#0D1836] text-[12px] lg:text-[13px] mb-0.5">{step.title}</h3>
                      <p className="text-[10px] lg:text-[11px] text-slate-500 leading-snug max-w-[120px]">{step.desc}</p>
                    </div>
                  </div>
                </motion.div>

                {/* Connecting Dotted Line Segment */}
                {index < PROCESS_STEPS.length - 1 && (
                  <motion.div
                    variants={{
                      hidden: { scaleX: 0, opacity: 0 },
                      visible: { scaleX: 1, opacity: 1, transition: { duration: 0.4, ease: "linear" } }
                    }}
                    className="hidden lg:block h-[2px] border-t-[2px] border-dotted border-slate-300 flex-1 mx-1 xl:mx-2 origin-left min-w-[10px]"
                  />
                )}
              </React.Fragment>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}

