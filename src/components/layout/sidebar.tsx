"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "@/components/ui/icon";

interface NavItem {
  label: string;
  href: string;
  icon: IconName;
}

const navItems: NavItem[] = [
  { label: "Главная", href: "/", icon: "Home" },
  { label: "Академия", href: "/dashboard", icon: "LayoutDashboard" },
  { label: "Навыки", href: "/skills", icon: "GitBranch" },
  { label: "Курсы", href: "/courses", icon: "BookOpen" },
  { label: "Проекты", href: "/projects", icon: "FolderOpen" },
  { label: "Промты", href: "/prompts", icon: "MessageSquare" },
  { label: "AI-инструменты", href: "/tools", icon: "Brain" },
  { label: "Тренды", href: "/trends", icon: "TrendingUp" },
  { label: "Конструктор", href: "/builder", icon: "GraduationCap" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-surface border-r border-border-light z-40 flex flex-col">
      {/* Logo */}
      <div className="p-6 pb-4">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gradient-start to-gradient-end flex items-center justify-center shadow-sm shadow-accent/20">
            <Icon name="Zap" className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-bold text-lg tracking-tight">Neural</span>
            <span className="text-gradient font-bold text-lg">Academy</span>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-2 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-accent-soft text-accent"
                  : "text-muted hover:text-foreground hover:bg-surface-alt"
              )}
            >
              <Icon
                name={item.icon}
                className={cn("w-[18px] h-[18px]", isActive ? "text-accent" : "text-muted-light")}
              />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border-light">
        <div className="glass rounded-xl p-3">
          <div className="flex items-center gap-2 mb-1">
            <Icon name="Flame" className="w-4 h-4 text-warning" />
            <span className="text-xs font-medium">Серия обучения</span>
          </div>
          <p className="text-xs text-muted">Заходи каждый день!</p>
        </div>
      </div>
    </aside>
  );
}
