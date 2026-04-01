"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

export function HeroSection() {
  return (
    <section className="relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative hero-gradient rounded-[32px] overflow-hidden min-h-[560px] flex flex-col justify-center px-12 py-16"
      >
        {/* Overlay gradients */}
        <div className="absolute inset-0 hero-gradient-overlay" />

        {/* Decorative elements */}
        <div className="absolute top-20 right-20 w-72 h-72 rounded-full bg-accent/10 blur-[100px] animate-float" />
        <div className="absolute bottom-20 left-40 w-56 h-56 rounded-full bg-purple-500/10 blur-[80px] animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute top-40 right-60 w-40 h-40 rounded-full bg-blue-400/8 blur-[60px] animate-float" style={{ animationDelay: "4s" }} />

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }} />

        {/* Content */}
        <div className="relative z-10 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-success animate-glow" />
            <span className="text-sm text-white/80">Персональная академия</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-5xl md:text-6xl font-bold text-white leading-[1.1] tracking-tight mb-6"
          >
            Научись создавать
            <br />
            <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
              с помощью AI
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-lg text-white/60 mb-10 max-w-lg leading-relaxed"
          >
            Программирование, React, вайбкодинг, промт-инжиниринг
            и нейросети — от основ до создания собственных проектов.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex items-center gap-4"
          >
            <Link href="/dashboard">
              <Button variant="accent" size="lg" className="shadow-lg shadow-accent/30">
                <Icon name="Play" className="w-4 h-4" />
                Начать обучение
              </Button>
            </Link>
            <Link href="/skills">
              <Button variant="ghost" size="lg" className="text-white/80 hover:text-white hover:bg-white/10">
                <Icon name="GitBranch" className="w-4 h-4" />
                Дерево навыков
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Right side decoration */}
        <div className="absolute right-12 top-1/2 -translate-y-1/2 hidden lg:block">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative"
          >
            {/* Floating skill nodes preview */}
            <div className="relative w-64 h-64">
              {[
                { x: 0, y: 40, label: "React", color: "#3b82f6", delay: 0.6 },
                { x: 80, y: 0, label: "AI", color: "#8b5cf6", delay: 0.7 },
                { x: 160, y: 50, label: "Промты", color: "#ec4899", delay: 0.8 },
                { x: 40, y: 120, label: "Код", color: "#6366f1", delay: 0.9 },
                { x: 140, y: 140, label: "Проекты", color: "#14b8a6", delay: 1.0 },
              ].map((node, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: node.delay, type: "spring", stiffness: 200 }}
                  className="absolute glass rounded-xl px-4 py-2 text-sm font-medium text-white/90 animate-float"
                  style={{
                    left: node.x,
                    top: node.y,
                    animationDelay: `${i * 0.8}s`,
                    borderLeft: `3px solid ${node.color}`,
                  }}
                >
                  {node.label}
                </motion.div>
              ))}

              {/* Connection lines */}
              <svg className="absolute inset-0 w-full h-full" style={{ zIndex: -1 }}>
                <line x1="40" y1="55" x2="100" y2="20" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                <line x1="120" y1="20" x2="180" y2="65" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                <line x1="80" y1="135" x2="160" y2="155" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                <line x1="40" y1="55" x2="60" y2="135" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              </svg>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
