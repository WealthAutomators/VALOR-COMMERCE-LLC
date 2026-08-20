"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { curatedCategories } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

const sizeClasses = {
  landscape: "md:col-span-2 aspect-[16/9] md:aspect-[2/1]",
  portrait: "aspect-[3/4] md:row-span-2 md:aspect-auto md:min-h-full",
  small: "aspect-[4/3]",
};

export function CuratedCategories() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="mb-10 max-w-xl">
          <p className="text-[11px] font-semibold tracking-[0.3em] text-secondary uppercase">Categories</p>
          <h2 className="mt-3 font-serif text-3xl tracking-tight md:text-5xl">EXPLORE THE EVERYDAY</h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4 md:auto-rows-[220px] md:gap-4">
          {curatedCategories.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className={cn(
                "group relative overflow-hidden bg-muted",
                sizeClasses[category.size]
              )}
            >
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-primary/20 transition-colors duration-500 group-hover:bg-primary/35" />
              <div className="absolute inset-0 flex items-end justify-between p-5 md:p-6">
                <span className="font-serif text-2xl text-white md:text-3xl">{category.name}</span>
                <ArrowRight className="h-5 w-5 text-white transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
