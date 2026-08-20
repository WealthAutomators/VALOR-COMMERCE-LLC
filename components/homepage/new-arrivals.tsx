"use client";

import { homepageNewArrivalSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";
import Link from "next/link";

export function NewArrivals() {
  const products = getProductsBySlugs(homepageNewArrivalSlugs);

  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.3em] text-secondary uppercase">New</p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight md:text-5xl">JUST IN</h2>
            <p className="mt-3 text-muted-foreground">Fresh discoveries selected for the season.</p>
          </div>
          <Link
            href="/new-arrivals"
            className="text-sm font-medium tracking-wide text-foreground underline-offset-4 hover:underline"
          >
            View all →
          </Link>
        </div>

        <div className="editorial-rail -mx-4 flex gap-5 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 lg:grid-cols-6">
          {products.map((product) => (
            <div key={product.id} className="w-[220px] shrink-0 md:w-auto">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
