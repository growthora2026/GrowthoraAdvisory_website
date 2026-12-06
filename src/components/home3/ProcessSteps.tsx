"use client";

import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

import { PROCESS } from "@/lib/site";

export function ProcessSteps() {
  return (
    <section className="py-24 relative overflow-hidden bg-slate-50">
      {/* Premium background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.5, 0.7, 0.5],
            x: [0, 20, 0],
            y: [0, -20, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-emerald-50/20 rounded-full mix-blend-multiply filter blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.7, 0.5],
            x: [0, -30, 0],
            y: [0, 20, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-[20%] right-[-10%] w-[30rem] h-[30rem] bg-indigo-200/40 rounded-full mix-blend-multiply filter blur-3xl"
        />
      </div>

      <div className="container px-4 mx-auto max-w-7xl relative z-10">
        <div className="max-w-2xl mb-20 text-center mx-auto md:text-left md:mx-0">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-950 to-slate-700 mb-6 leading-tight"
          >
            Four steps from first call to disbursal.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-emerald-800 font-medium"
          >
            One team owns every step - no hand-offs, no "speak to the next department."
          </motion.p>
        </div>

        <div className="relative mt-12 md:mt-24">
          {/* Horizontal animated line for desktop */}
          <div className="hidden md:block absolute top-[28px] left-8 right-8 h-[2px] bg-slate-200 rounded-full">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut", delay: 0.3 }}
              className="h-full bg-gradient-to-r from-emerald-950 via-[#e2a880] to-emerald-950 rounded-full shadow-lg"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 relative z-10">
            {PROCESS.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6, type: "spring" }}
                className="relative group cursor-default"
              >
                {/* Mobile vertical line connecting steps */}
                {index !== PROCESS.length - 1 && (
                  <div className="md:hidden absolute top-[56px] bottom-[-48px] left-[28px] w-[2px] bg-slate-200 -z-10" />
                )}

                <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-emerald-950 to-slate-800 text-emerald-950 flex items-center justify-center font-bold mb-6 ring-[10px] ring-slate-50 shadow-xl group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(147,51,234,0.3)] transition-all duration-300 ease-out z-20 mx-auto md:mx-0">
                  <span className="relative z-10">{step.step}</span>
                  {/* Subtle glow behind the number on hover */}
                  <div className="absolute inset-0 rounded-full bg-emerald-50 opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-300"></div>
                </div>

                <div className="bg-white/60 backdrop-blur-md rounded-2xl p-6 border border-white/40 shadow-[0_8px_30px_rgb(0,0,0,0.02)] group-hover:bg-white group-hover:shadow-[0_20px_40px_rgb(0,0,0,0.06)] group-hover:-translate-y-1 transition-all duration-300 text-center md:text-left h-full">
                  <h3 className="text-xl font-bold text-emerald-950 mb-3 group-hover:text-emerald-950 transition-colors duration-300">{step.title}</h3>
                  <p className="text-emerald-800 text-sm leading-relaxed">{step.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-20 pt-8 border-t border-slate-200/60 text-sm text-emerald-700 text-center md:text-left"
        >
          Typical lender-readiness work begins immediately. <span className="font-semibold text-slate-800 bg-emerald-50/10 px-2 py-1 rounded">Sanction timelines depend on scheme and bank review - we share a written estimate at the start of every engagement.</span>
        </motion.div>
      </div>
    </section>
  );
}

