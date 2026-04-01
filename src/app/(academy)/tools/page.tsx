"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { aiTools } from "@/data/tools";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { Icon } from "@/components/ui/icon";

const tagFilters = ["all", "для кода", "для учёбы", "для ресёрча", "для генерации"];

export default function ToolsPage() {
  const [activeTag, setActiveTag] = useState("all");

  const filtered = activeTag === "all"
    ? aiTools
    : aiTools.filter((t) => t.tags.includes(activeTag as any));

  return (
    <div>
      <PageHeader
        title="AI-инструменты"
        description="Каталог нейросетей и AI-сервисов — что использовать и для чего"
      />

      <div className="flex gap-2 mb-8 flex-wrap">
        {tagFilters.map((tag) => (
          <Button
            key={tag}
            variant={activeTag === tag ? "accent" : "secondary"}
            size="sm"
            onClick={() => setActiveTag(tag)}
          >
            {tag === "all" ? "Все" : tag}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((tool, i) => (
          <motion.div
            key={tool.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card hover className="h-full group">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-accent-soft flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                  <Icon name={tool.icon as any} className="w-6 h-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{tool.title}</h3>
                  <p className="text-sm text-muted mt-1">{tool.description}</p>
                </div>
              </div>

              <div className="bg-surface-alt rounded-xl p-4 mb-4">
                <p className="text-sm font-medium mb-1">Для чего:</p>
                <p className="text-sm text-muted">{tool.purpose}</p>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {tool.tags.map((tag) => (
                    <Badge key={tag} variant="accent">{tag}</Badge>
                  ))}
                </div>
                <Icon name="ExternalLink" className="w-4 h-4 text-muted-light" />
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
