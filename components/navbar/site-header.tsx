"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { company } from "@/data/company";
import { announcementMessage } from "@/data/homepage";
import { categoryNavLinks, navigationLinks } from "@/data/navigation";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/navbar/search-bar";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const { itemCount } = useCart();
  const { wishlist } = useWishlist();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm">
      <div className="bg-primary text-center">
        <p className="px-4 py-1.5 text-[11px] font-medium tracking-[0.18em] text-white uppercase">
          {announcementMessage}
        </p>
      </div>

      <div
        className={cn(
          "border-b border-border transition-all duration-300",
          scrolled ? "py-0" : "py-1"
        )}
      >
        <Container>
          {/* Desktop editorial header */}
          <div className="hidden lg:block">
            <div
              className={cn(
                "grid grid-cols-[1fr_auto_1fr] items-center gap-6 transition-all duration-300",
                scrolled ? "h-14" : "h-20"
              )}
            >
              <nav className="flex items-center gap-6 justify-self-start">
                {navigationLinks.map((link) => (
                  <Link
                    key={link.href + link.label}
                    href={link.href}
                    className="text-[13px] font-medium tracking-wide text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <Link href="/" className="justify-self-center text-center">
                <span
                  className={cn(
                    "font-serif tracking-[0.22em] text-foreground transition-all duration-300",
                    scrolled ? "text-lg" : "text-2xl md:text-[1.75rem]"
                  )}
                >
                  VALOR COMMERCE
                </span>
              </Link>

              <div className="flex items-center gap-1 justify-self-end">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9"
                  onClick={() => setSearchOpen((v) => !v)}
                  aria-label="Search"
                >
                  <Search className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" asChild className="relative h-9 w-9">
                  <Link href="/wishlist" aria-label="Wishlist">
                    <Heart className="h-4 w-4" />
                    {wishlist.length > 0 && (
                      <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white">
                        {wishlist.length}
                      </span>
                    )}
                  </Link>
                </Button>
                <Button variant="ghost" size="icon" asChild className="h-9 w-9">
                  <Link href="/profile" aria-label="Account">
                    <User className="h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="ghost" size="icon" asChild className="relative h-9 w-9">
                  <Link href="/cart" aria-label="Cart">
                    <ShoppingBag className="h-4 w-4" />
                    {itemCount > 0 && (
                      <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                        {itemCount}
                      </span>
                    )}
                  </Link>
                </Button>
              </div>
            </div>

            <nav
              className={cn(
                "flex items-center justify-center gap-8 border-t border-border/80 transition-all duration-300",
                scrolled ? "h-0 overflow-hidden opacity-0" : "h-10 opacity-100"
              )}
            >
              {categoryNavLinks.map((link) =>
                link.children ? (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setMoreOpen(true)}
                    onMouseLeave={() => setMoreOpen(false)}
                  >
                    <button
                      type="button"
                      className="text-[12px] tracking-[0.14em] text-muted-foreground uppercase transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </button>
                    {moreOpen && (
                      <div className="absolute left-1/2 top-full z-50 mt-0 min-w-[180px] -translate-x-1/2 border border-border bg-card py-2 shadow-sm">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block px-4 py-2 text-sm text-foreground/80 hover:bg-muted hover:text-foreground"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-[12px] tracking-[0.14em] text-muted-foreground uppercase transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                )
              )}
            </nav>
          </div>

          {/* Mobile header */}
          <div className="flex h-14 items-center justify-between lg:hidden">
            <Link href="/" className="font-serif text-base tracking-[0.16em] text-foreground">
              VALOR COMMERCE
            </Link>
            <div className="flex items-center gap-0.5">
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9"
                onClick={() => setSearchOpen((v) => !v)}
                aria-label="Search"
              >
                <Search className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" asChild className="relative h-9 w-9">
                <Link href="/cart" aria-label="Cart">
                  <ShoppingBag className="h-4 w-4" />
                  {itemCount > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                      {itemCount}
                    </span>
                  )}
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Menu"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </Container>

        {searchOpen && (
          <div className="border-t border-border bg-background">
            <SearchBar onClose={() => setSearchOpen(false)} />
          </div>
        )}

        {mobileOpen && (
          <div className="border-t border-border bg-background lg:hidden">
            <Container className="py-4">
              <ul className="space-y-1">
                {[...navigationLinks, ...categoryNavLinks.filter((l) => !l.children)].map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="block py-2.5 text-sm font-medium tracking-wide"
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/wishlist" className="block py-2.5 text-sm" onClick={() => setMobileOpen(false)}>
                    Wishlist {wishlist.length > 0 ? `(${wishlist.length})` : ""}
                  </Link>
                </li>
                <li>
                  <Link href="/profile" className="block py-2.5 text-sm" onClick={() => setMobileOpen(false)}>
                    Account
                  </Link>
                </li>
                <li>
                  <Link href="/categories" className="block py-2.5 text-sm" onClick={() => setMobileOpen(false)}>
                    All Categories
                  </Link>
                </li>
              </ul>
              <p className="mt-4 text-xs text-muted-foreground">{company.tagline}</p>
            </Container>
          </div>
        )}
      </div>

      {/* Hidden logo for SEO/accessibility fallback */}
      <span className="sr-only">
        <Image src="/logo/logo.svg" alt={company.name} width={1} height={1} />
      </span>
    </header>
  );
}
