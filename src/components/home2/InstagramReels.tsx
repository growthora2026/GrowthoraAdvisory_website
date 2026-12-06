"use client";

import { motion } from "motion/react";
import { Play } from "lucide-react";

export function InstagramReels() {
  const reels = [
    { id: 1, title: "MSME Loan Process Explained", views: "15K", link: "https://www.instagram.com/p/DaK4B-3FyIy/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==" },
    { id: 2, title: "Top 3 Subsidies for Manufacturers", views: "32K", link: "https://www.instagram.com/p/Daroh8Cq4fr/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==" },
    { id: 3, title: "How to get DPIIT Registered", views: "8.5K", link: "https://www.instagram.com/p/DcV6ZWXDBXc/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==" },
    { id: 4, title: "GST Filing Hacks for 2026", views: "21K", link: "https://www.instagram.com/reel/Db2vMzsxlZ6/?utm_source=ig_web_copy_link&igsi=MzRlODBiNWFlZA==" },
  ];

  return (
    <section className="py-20 bg-[#FAFAFA]">
      <div className="container px-4 mx-auto max-w-7xl">
        {/* Profile Header Container */}
        <div className="max-w-7xl mx-auto mb-16">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 md:gap-12">
            
            {/* Left Side: Logo, Handle, Buttons */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              {/* Profile Picture */}
              <div className="relative shrink-0">
                <div className="w-20 h-20 md:w-20 md:h-20 rounded-full p-1 bg-gradient-to-tr from-yellow-400 via-pink-500 to-teal-500">
                  <div className="w-full h-full bg-white rounded-full flex items-center justify-center p-1 overflow-hidden">
                    <img src="https://growthoraadvisory.com/_next/image?url=%2Flogo.png&w=256&q=75" alt="logo" width={100} height={100} className="w-full h-full rounded-full object-cover" />
                  </div>
                </div>
              </div>
              
              {/* Name & Buttons */}
              <div className="flex flex-col items-center sm:items-start justify-center pt-2 gap-3">
                <h2 className="text-xl md:text-2xl font-semibold text-slate-900">growthora_advisory</h2>
                <div className="flex gap-2">
                  <a href="https://www.instagram.com/growthora_advisory" target="_blank" rel="noopener noreferrer" className="px-6 py-1.5 bg-[#0095F6] hover:bg-[#1877F2] text-white font-semibold rounded-lg text-sm transition-colors">
                    Follow
                  </a>
                  <a href="https://www.instagram.com/growthora_advisory" target="_blank" rel="noopener noreferrer" className="px-6 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-900 font-semibold rounded-lg text-sm transition-colors">
                    Message
                  </a>
                </div>
              </div>
            </div>
            
            {/* Right Side: Bio */}
            <div className="text-sm md:text-base text-slate-800 text-center md:text-left flex-shrink-0 pt-2">
              <div className="font-semibold mb-1">Growthora_Advisory</div>
              <div className="text-slate-500 mb-1">Startup & MSME Advisory</div>
              <div>Incorporation • Growth Strategy • Compliance</div>
              <div>Capital Advisory • Global Expansion • SME IPO</div>
            </div>

          </div>
        </div>

        {/* Reels Grid */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-6 -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {reels.map((reel, index) => (
            <motion.a
              key={reel.id}
              href={reel.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="shrink-0 w-[70vw] sm:w-[250px] snap-center md:w-auto group relative aspect-[9/16] bg-slate-900 rounded-3xl overflow-hidden shadow-md cursor-pointer block"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-blue-900 opacity-80 group-hover:scale-105 transition-transform duration-700" />
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="w-6 h-6 text-white fill-white ml-1" />
                </div>
              </div>

              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                <h4 className="text-white font-medium text-sm md:text-base leading-tight mb-2">
                  {reel.title}
                </h4>
                <div className="flex items-center gap-1 text-white/80 text-xs">
                   <Play className="w-3 h-3" /> {reel.views} views
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

