"use client";

import { homepageFeaturedSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";
import { cn } from "@/lib/utils";
import Link from "next/link";

export function ProductCollection() {
  const products = getProductsBySlugs(homepageFeaturedSlugs);

  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-lg">
            <p className="text-[11px] font-semibold tracking-[0.3em] text-secondary uppercase">Collection</p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight md:text-5xl">THE COLLECTION</h2>
            <p className="mt-3 text-muted-foreground">
              A magazine-style selection of pieces worth living with.
            </p>
          </div>
          <Link href="/shop" className="text-sm font-medium tracking-wide underline-offset-4 hover:underline">
            Shop all →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-12 md:gap-x-6 md:gap-y-14">
          {products.map((product, index) => {
            const featured = index === 0 || index === 5;
            return (
              <div
                key={product.id}
                className={cn(
                  featured
                    ? "col-span-2 md:col-span-6 lg:col-span-5"
                    : "col-span-1 md:col-span-4 lg:col-span-3",
                  index === 1 && "md:col-start-7 lg:col-start-7",
                  index === 2 && "lg:col-start-10",
                  index === 6 && "md:col-start-7 lg:col-start-6"
                )}
              >
                <ProductCard
                  product={product}
                  className={featured ? "[&_.product-image]:aspect-[4/5]" : undefined}
                />
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
