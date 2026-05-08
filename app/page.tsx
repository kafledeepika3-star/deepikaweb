"use client";

import { useState, useEffect } from "react";
import { CafeHeader } from "@/components/cafe-header";
import { CafeHero } from "@/components/cafe-hero";
import { MenuSection } from "@/components/menu-section";
import { CafeFooter } from "@/components/cafe-footer";
import { categories, menuItems } from "@/lib/menu-data";

export default function CafeMenuPage() {
  const [activeCategory, setActiveCategory] = useState<string>("coffee");

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId);
    const element = document.getElementById(categoryId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Update active category based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const sections = categories.map((cat) => ({
        id: cat.id,
        element: document.getElementById(cat.id),
      }));

      for (const section of sections) {
        if (section.element) {
          const rect = section.element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom > 150) {
            setActiveCategory(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <CafeHeader
        activeCategory={activeCategory}
        onCategoryClick={handleCategoryClick}
      />

      <main className="flex-1">
        <CafeHero />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16">
          <div className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
              Our Menu
            </h2>
            <p className="mt-2 text-muted-foreground">
              Fresh ingredients, thoughtful preparation, exceptional taste.
            </p>
          </div>

          <div className="space-y-16">
            {categories.map((category) => {
              const categoryItems = menuItems.filter(
                (item) => item.category === category.id
              );
              return (
                <MenuSection
                  key={category.id}
                  category={category}
                  items={categoryItems}
                />
              );
            })}
          </div>
        </div>
      </main>

      <CafeFooter />
    </div>
  );
}
