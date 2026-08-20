"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { heroSlides } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function HeroBanner() {
  const slide = heroSlides[0];
  const [line1, line2] = slide.headline.split("\n");

  return (
    <section className="relative overflow-hidden bg-background">
      <div className="relative min-h-[88vh] w-full lg:min-h-[92vh]">
        <div className="absolute inset-0 lg:left-[8%] lg:right-0">
          <Image
            src={slide.image}
            alt={slide.headline.replace("\n", " ")}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent lg:via-background/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
        </div>

        <Container className="relative flex min-h-[88vh] items-end pb-16 pt-28 lg:min-h-[92vh] lg:items-center lg:pb-24 lg:pt-20">
          <motion.div
            className="max-w-xl"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.span
              className="inline-block text-[11px] font-semibold tracking-[0.35em] text-secondary uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Valor Edit
            </motion.span>

            <h1 className="mt-5 font-serif text-5xl leading-[0.95] tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-[5.25rem]">
              <span className="block">{line1}</span>
              <span className="block">{line2}</span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-relaxed text-foreground/75 sm:text-lg">
              {slide.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href={slide.ctaLink}>{slide.ctaText}</Link>
              </Button>
              {slide.secondaryCtaText && slide.secondaryCtaLink && (
                <Button asChild size="lg" variant="outline">
                  <Link href={slide.secondaryCtaLink}>{slide.secondaryCtaText}</Link>
                </Button>
              )}
            </div>
          </motion.div>
        </Container>
      </div>
    </section>
  );
}
