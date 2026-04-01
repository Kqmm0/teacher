"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Icon } from "@/components/ui/icon";
import { Button } from "@/components/ui/button";

export function FloatingNav() {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 glass rounded-2xl px-6 py-3 flex items-center gap-6"
    >
      <Link href="/" className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-gradient-start to-gradient-end flex items-center justify-center">
          <Icon name="Zap" className="w-4 h-4 text-white" />
        </div>
        <span className="font-bold tracking-tight">Neural<span className="text-gradient">Academy</span></span>
      </Link>

      <div className="h-5 w-px bg-border" />

      <div className="flex items-center gap-1">
        {[
          { label: "Курсы", href: "/courses" },
          { label: "Навыки", href: "/skills" },
          { label: "Проекты", href: "/projects" },
          { label: "Промты", href: "/prompts" },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="px-3 py-1.5 text-sm text-muted hover:text-foreground transition-colors rounded-lg hover:bg-white/40"
          >
            {item.label}
          </Link>
        ))}
      </div>

      <Link href="/dashboard">
        <Button size="sm" variant="accent">
          <Icon name="Play" className="w-3.5 h-3.5" />
          Начать
        </Button>
      </Link>
    </motion.nav>
  );
}
