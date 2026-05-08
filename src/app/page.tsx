"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ShieldAlert,
  Ban,
  ServerCrash,
  KeyRound,
  Bot,
  Wifi,
  Search,
  Play,
  X,
} from "lucide-react"
import { Card } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogOverlay,
  DialogPortal,
} from "@/components/ui/dialog"

const ATTACKS = [
  {
    id: "dos",
    title: "Denial of Service (DoS)",
    icon: Ban,
    colorClass: "text-orange-400",
    bgClass: "bg-orange-400/10",
    videoId: "ICYwU9rQAU8", // Placeholder
  },
  {
    id: "ddos",
    title: "Distributed DoS (DDoS)",
    icon: ServerCrash,
    colorClass: "text-rose-400",
    bgClass: "bg-rose-400/10",
    videoId: "ICYwU9rQAU8",
  },
  {
    id: "brute",
    title: "Brute Force Attack",
    icon: KeyRound,
    colorClass: "text-emerald-400",
    bgClass: "bg-emerald-400/10",
    videoId: "ICYwU9rQAU8",
  },
  {
    id: "mirai",
    title: "Mirai Botnet Attack",
    icon: Bot,
    colorClass: "text-purple-400",
    bgClass: "bg-purple-400/10",
    videoId: "ICYwU9rQAU8",
  },
  {
    id: "mitm",
    title: "Man-in-the-Middle (MITM)",
    icon: Wifi,
    colorClass: "text-blue-400",
    bgClass: "bg-blue-400/10",
    videoId: "ICYwU9rQAU8",
  },
  {
    id: "recon",
    title: "Reconnaissance",
    icon: Search,
    colorClass: "text-amber-400",
    bgClass: "bg-amber-400/10",
    videoId: "ICYwU9rQAU8",
  },
]

export default function Home() {
  const [selectedAttack, setSelectedAttack] = useState<typeof ATTACKS[0] | null>(null)

  return (
    <div className="relative flex flex-col flex-grow">
      {/* 1. Background */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {/* Grid overlay */}
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: "linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px)",
            backgroundSize: "60px 60px"
          }}
        />
        {/* Radial Gradient Glow */}
        <div 
          className="absolute -top-[30%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full blur-[120px]"
          style={{ background: "radial-gradient(circle, rgba(59,130,246,0.08) 0%, rgba(0,0,0,0) 70%)" }}
        />
      </div>

      {/* 2. Header */}
      <header className="relative z-10 w-full border-b border-white/5 bg-[#0d0e13]/80 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center px-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/JIAD.png" alt="JIAD" className="h-8 w-auto" />
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex-grow py-16 px-6">
        <div className="mx-auto max-w-6xl">
          
          {/* 3. Section Title */}
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-14"
          >
            <div className="flex items-center gap-3 mb-2">
              <ShieldAlert className="h-6 w-6 text-blue-400/70" />
              <h1 className="text-[30px] font-bold tracking-tight text-white lg:text-[36px]">
                Demonstration Videos
              </h1>
            </div>
            <p className="max-w-md text-[16px] text-gray-400 lg:text-[18px]">
              Click any scenario to watch the demonstration.
            </p>
          </motion.div>

          {/* 4. Attack Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ATTACKS.map((attack, index) => {
              const Icon = attack.icon
              return (
                <motion.div
                  key={attack.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card 
                    className="group relative flex min-h-[140px] cursor-pointer flex-col overflow-hidden rounded-xl border-white/[0.06] bg-[#12131a] p-5 transition-all duration-300 hover:border-white/[0.12] hover:bg-[#181924]"
                    onClick={() => setSelectedAttack(attack)}
                  >
                    {/* Hover Glow */}
                    <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                         style={{ background: "radial-gradient(circle at center, rgba(59,130,246,0.05) 0%, transparent 60%)" }} />
                    
                    <div className="relative z-10 flex flex-1 items-start justify-between gap-4">
                      {/* Icon */}
                      <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${attack.bgClass}`}>
                        <Icon className={`h-8 w-8 ${attack.colorClass} transition-all duration-300 group-hover:rotate-[5deg] group-hover:scale-[1.15] group-hover:drop-shadow-[0_0_8px_rgba(59,130,246,0.3)]`} />
                      </div>
                      
                      {/* Play Button */}
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.06] transition-colors duration-300 group-hover:bg-blue-500/20">
                        <Play className="h-5 w-5 fill-current text-gray-500 transition-colors duration-300 group-hover:text-blue-400" />
                      </div>
                    </div>
                    
                    {/* Title */}
                    <div className="relative z-10 mt-4">
                      <h3 className="text-[16px] font-bold text-gray-200 transition-colors duration-300 group-hover:text-white">
                        {attack.title}
                      </h3>
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </main>

      {/* 5. Video Dialog */}
      <Dialog open={!!selectedAttack} onOpenChange={(open) => !open && setSelectedAttack(null)}>
        <AnimatePresence>
          {selectedAttack && (
            <DialogPortal forceMount>
              <DialogOverlay className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm" />
              <DialogContent className="fixed left-1/2 top-1/2 z-50 w-full max-w-[768px] -translate-x-1/2 -translate-y-1/2 border-white/10 bg-[#12131a] p-0 shadow-2xl sm:rounded-lg overflow-hidden">
                <div className="relative aspect-video w-full bg-black">
                  {/* Close Button */}
                  <button 
                    onClick={() => setSelectedAttack(null)}
                    className="absolute right-4 top-4 z-[100] flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/60 backdrop-blur-md transition-all duration-200 hover:border-red-500 hover:bg-red-500 focus:outline-none"
                  >
                    <X className="h-5 w-5 text-white drop-shadow-lg" />
                  </button>
                  
                  {/* YouTube Iframe */}
                  <iframe 
                    className="h-full w-full rounded-t-lg"
                    src={`https://www.youtube.com/embed/${selectedAttack.videoId}?autoplay=1&rel=0`} 
                    title={selectedAttack.title} 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                  />
                </div>
                
                {/* Info Bar */}
                <div className="bg-[#0d0e13] px-6 py-4">
                  <div className="flex items-center gap-3">
                    <selectedAttack.icon className={`h-6 w-6 ${selectedAttack.colorClass}`} />
                    <div>
                      <h2 className="text-lg font-bold text-gray-100">{selectedAttack.title}</h2>
                      <p className="text-sm text-gray-500">Cybersecurity attack demonstration</p>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </DialogPortal>
          )}
        </AnimatePresence>
      </Dialog>

      {/* 6. Footer */}
      <footer className="relative z-10 mt-auto border-t border-white/5 bg-[#08090c] py-5">
        <div className="mx-auto text-center">
          <p className="text-[14px] text-gray-600">JIAD Project — 2026</p>
        </div>
      </footer>
    </div>
  )
}
