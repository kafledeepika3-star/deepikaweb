"use client";

import { Coffee, Leaf, Croissant, Sunrise, Utensils } from "lucide-react";
import type { MenuCategory, MenuItem } from "@/lib/menu-data";
import { MenuItemCard } from "./menu-item-card";

interface MenuSectionProps {
  category: MenuCategory;
  items: MenuItem[];
}

const iconMap: Record<string, React.ReactNode> = {
  coffee: <Coffee className="w-6 h-6" />,
  leaf: <Leaf className="w-6 h-6" />,
  croissant: <Croissant className="w-6 h-6" />,
  sunrise: <Sunrise className="w-6 h-6" />,
  utensils: <Utensils className="w-6 h-6" />,
};

export function MenuSection({ category, items }: MenuSectionProps) {
  return (
    <section id={category.id} className="scroll-mt-24">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
          {iconMap[category.icon]}
        </div>
        <div>
          <h3 className="text-2xl font-bold text-foreground">{category.name}</h3>
          <p className="text-sm text-muted-foreground">{category.description}</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <MenuItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
