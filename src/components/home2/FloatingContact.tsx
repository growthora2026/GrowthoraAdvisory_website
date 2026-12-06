"use client";

import { motion } from "motion/react";
import { Phone, MessageCircle, Mail } from "lucide-react";
import Link from "next/link";

export function FloatingContact() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1, duration: 0.5 }}
      className="fixed right-4 top-1/2 -translate-y-1/2 z-[100] flex flex-col gap-3 bg-white/80 backdrop-blur-md p-2 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-white/20"
    >
      <Link href="tel:+919605437479" className="group relative flex items-center justify-center w-10 h-10 rounded-full bg-slate-50 hover:bg-slate-100 transition-colors">
        <Phone className="w-5 h-5 text-slate-700 group-hover:text-slate-900 transition-colors" />
        <span className="absolute right-full mr-4 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          Call Us
        </span>
      </Link>
      
      <Link href="https://wa.me/919605437479" target="_blank" rel="noopener noreferrer" className="group relative flex items-center justify-center w-10 h-10 rounded-full bg-[#25D366]/10 hover:bg-[#25D366]/20 transition-colors">
        <MessageCircle className="w-5 h-5 text-[#25D366]" />
        <span className="absolute right-full mr-4 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          WhatsApp
        </span>
      </Link>

      <Link href="mailto:info@growthora.com" className="group relative flex items-center justify-center w-10 h-10 rounded-full bg-blue-50 hover:bg-blue-100 transition-colors">
        <Mail className="w-5 h-5 text-blue-600 group-hover:text-blue-700 transition-colors" />
        <span className="absolute right-full mr-4 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          Email Us
        </span>
      </Link>
    </motion.div>
  );
}
