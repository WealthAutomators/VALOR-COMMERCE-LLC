"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Check } from "lucide-react";
import { useState } from "react";
import { homepageBestsellerSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";
import { StarRating } from "@/components/ui/star-rating";
import { Button } from "@/components/ui/button";
import { formatPrice, calculateDiscount } from "@/lib/format";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function BestSellers() {
  const products = getProductsBySlugs(homepageBestsellerSlugs);
  const featured = products[0];
  const supporting = products.slice(1);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [added, setAdded] = useState(false);

  if (!featured) return null;

  const inWishlist = isInWishlist(featured.id);
  const hasDiscount = featured.salePrice && featured.salePrice < featured.price;
  const discountPercent = hasDiscount ? calculateDiscount(featured.price, featured.salePrice!) : 0;

  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.3em] text-secondary uppercase">Favorites</p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight md:text-5xl">MOST LOVED</h2>
          </div>
          <Link href="/best-sellers" className="text-sm font-medium tracking-wide underline-offset-4 hover:underline">
            View all →
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="group relative lg:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden bg-muted">
              <Link href={`/product/${featured.slug}`}>
                <Image
                  src={featured.images[0]}
                  alt={featured.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </Link>
              {hasDiscount && (
                <Badge variant="sale" className="absolute left-4 top-4 rounded-none">
                  -{discountPercent}%
                </Badge>
              )}
              <button
                type="button"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center bg-card/90 transition-colors hover:bg-card"
                onClick={() => toggleWishlist(featured.id)}
                aria-label="Wishlist"
              >
                <Heart className={cn("h-4 w-4", inWishlist && "fill-accent text-accent")} />
              </button>
            </div>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <Link href={`/product/${featured.slug}`}>
                  <h3 className="font-serif text-2xl tracking-tight hover:text-accent">{featured.name}</h3>
                </Link>
                <div className="mt-2">
                  <StarRating rating={featured.rating} reviews={featured.reviews} />
                </div>
                <div className="mt-2 flex items-center gap-2">
                  {hasDiscount ? (
                    <>
                      <span className="text-base font-semibold text-accent">
                        {formatPrice(featured.salePrice!)}
                      </span>
                      <span className="text-sm text-muted-foreground line-through">
                        {formatPrice(featured.price)}
                      </span>
                    </>
                  ) : (
                    <span className="text-base font-semibold">{formatPrice(featured.price)}</span>
                  )}
                </div>
              </div>
              <Button
                size="sm"
                onClick={() => {
                  addToCart(featured);
                  setAdded(true);
                  setTimeout(() => setAdded(false), 1500);
                }}
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4" /> Added
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" /> Add to Cart
                  </>
                )}
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:col-span-6 lg:grid-cols-2 xl:grid-cols-2">
            {supporting.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
