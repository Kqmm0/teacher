"use client";

import { motion } from "framer-motion";
import { aiTrends } from "@/data/tools";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { Icon } from "@/components/ui/icon";

export default function TrendsPage() {
  return (
    <div>
      <PageHeader
        title="AI-тренды"
        description="Актуальные тренды мира нейросетей — что важно и где применить"
      />

      <div className="space-y-5">
        {aiTrends.map((trend, i) => (
          <motion.div
            key={trend.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card hover className="group">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-soft to-purple-50 flex items-center justify-center shrink-0">
                  <Icon name="TrendingUp" className="w-6 h-6 text-accent" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold">{trend.title}</h3>
                    <Badge variant="outline">{trend.date}</Badge>
                  </div>
                  <p className="text-muted mb-4">{trend.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-accent-soft/50 rounded-xl p-4">
                      <p className="text-xs font-medium text-accent mb-1">Почему важно</p>
                      <p className="text-sm text-foreground/80">{trend.importance}</p>
                    </div>
                    <div className="bg-success-soft/50 rounded-xl p-4">
                      <p className="text-xs font-medium text-success mb-1">Где применить</p>
                      <p className="text-sm text-foreground/80">{trend.application}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {trend.tags.map((tag) => (
                      <Badge key={tag} variant="outline">{tag}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
