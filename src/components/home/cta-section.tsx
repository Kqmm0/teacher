"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

export function CTASection() {
  return (
    <section className="mt-16 mb-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative bg-gradient-to-br from-foreground via-gray-800 to-gray-900 rounded-[28px] overflow-hidden px-12 py-16 text-center"
      >
        {/* Decorative */}
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-accent/10 blur-[60px]" />
        <div className="absolute bottom-10 right-10 w-40 h-40 rounded-full bg-purple-500/10 blur-[60px]" />

        <div className="relative z-10 max-w-lg mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 mb-6">
            <Icon name="Sparkles" className="w-4 h-4 text-accent-light" />
            <span className="text-sm text-white/70">Готов начать?</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
            Первый шаг — самый важный
          </h2>
          <p className="text-white/50 mb-8 leading-relaxed">
            Начни с основ и двигайся к созданию собственных проектов.
            Каждый урок — это маленькая победа.
          </p>

          <div className="flex items-center justify-center gap-4">
            <Link href="/dashboard">
              <Button variant="accent" size="lg">
                <Icon name="Play" className="w-4 h-4" />
                Начать обучение
              </Button>
            </Link>
            <Link href="/skills">
              <Button variant="ghost" size="lg" className="text-white/70 hover:text-white hover:bg-white/10">
                Дерево навыков
              </Button>
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
