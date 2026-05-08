import { cn } from "@/lib/utils";
import type { MenuItem } from "@/lib/menu-data";
import { Sparkles } from "lucide-react";

interface MenuItemCardProps {
  item: MenuItem;
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  return (
    <div
      className={cn(
        "group relative p-5 rounded-xl border border-border bg-card transition-all duration-200",
        "hover:shadow-lg hover:border-primary/20 hover:-translate-y-0.5",
        item.featured && "ring-1 ring-primary/20"
      )}
    >
      {item.featured && (
        <div className="absolute -top-2 right-4">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary text-primary-foreground text-xs font-medium">
            <Sparkles className="w-3 h-3" />
            Popular
          </span>
        </div>
      )}

      <div className="flex justify-between items-start gap-4">
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
            {item.name}
          </h4>
          <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
            {item.description}
          </p>
          {item.tags && item.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded-md bg-muted text-muted-foreground text-xs"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="text-right">
          <span className="text-lg font-bold text-foreground">
            ${item.price.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}
