"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { promptTemplates } from "@/data/prompts";
import { useCopyToClipboard } from "@/lib/hooks";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { Icon } from "@/components/ui/icon";

export default function PromptsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedPrompt, setSelectedPrompt] = useState<string | null>(null);
  const { copied, copy } = useCopyToClipboard();

  const categories = ["all", ...Array.from(new Set(promptTemplates.map((p) => p.category)))];
  const filtered = activeCategory === "all"
    ? promptTemplates
    : promptTemplates.filter((p) => p.category === activeCategory);

  const viewingPrompt = promptTemplates.find((p) => p.id === selectedPrompt);

  return (
    <div>
      <PageHeader
        title="Prompt Forge"
        description="Библиотека шаблонов промтов для любых задач — копируй и используй"
      />

      <div className="flex gap-2 mb-8 flex-wrap">
        {categories.map((cat) => (
          <Button
            key={cat}
            variant={activeCategory === cat ? "accent" : "secondary"}
            size="sm"
            onClick={() => setActiveCategory(cat)}
          >
            {cat === "all" ? "Все" : cat}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((prompt, i) => (
          <motion.div
            key={prompt.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card hover className="h-full group cursor-pointer" onClick={() => setSelectedPrompt(prompt.id)}>
              <Badge variant="accent" className="mb-3">{prompt.category}</Badge>
              <h3 className="font-semibold text-lg mb-2">{prompt.title}</h3>
              <p className="text-sm text-muted mb-4 line-clamp-2">{prompt.description}</p>
              <p className="text-xs text-muted-light mb-3">{prompt.useCase}</p>
              <div className="flex flex-wrap gap-1.5">
                {prompt.tags.map((tag) => (
                  <Badge key={tag} variant="outline">{tag}</Badge>
                ))}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Prompt Viewer Drawer */}
      <AnimatePresence>
        {viewingPrompt && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 z-40"
              onClick={() => setSelectedPrompt(null)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 w-[480px] bg-surface border-l border-border-light z-50 flex flex-col"
            >
              <div className="flex items-center justify-between p-6 border-b border-border-light">
                <h2 className="text-xl font-bold">{viewingPrompt.title}</h2>
                <Button variant="ghost" size="sm" onClick={() => setSelectedPrompt(null)}>
                  <Icon name="X" className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex-1 overflow-y-auto p-6">
                <p className="text-muted mb-4">{viewingPrompt.description}</p>
                <div className="flex items-center gap-2 mb-6">
                  <Badge variant="accent">{viewingPrompt.category}</Badge>
                  {viewingPrompt.tags.map((tag) => (
                    <Badge key={tag} variant="outline">{tag}</Badge>
                  ))}
                </div>

                <div className="relative">
                  <pre className="bg-gray-900 text-gray-100 rounded-xl p-6 text-sm leading-relaxed font-mono whitespace-pre-wrap">
                    {viewingPrompt.template}
                  </pre>
                  <Button
                    variant="accent"
                    size="sm"
                    className="absolute top-3 right-3"
                    onClick={() => copy(viewingPrompt.template)}
                  >
                    <Icon name={copied ? "Check" : "Copy"} className="w-4 h-4" />
                    {copied ? "Скопировано" : "Копировать"}
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
