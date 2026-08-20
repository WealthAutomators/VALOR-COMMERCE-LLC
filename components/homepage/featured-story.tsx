import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredStory } from "@/data/homepage";
import { Container } from "@/components/ui/container";

export function FeaturedStory() {
  const [line1, line2] = featuredStory.title.split("\n");

  return (
    <section className="border-y border-border bg-card py-16 md:py-28">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.3em] text-secondary uppercase">
              {featuredStory.label}
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
              <span className="block">{line1}</span>
              <span className="block">{line2}</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              {featuredStory.description}
            </p>
            <Link
              href={featuredStory.ctaLink}
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium tracking-wide text-foreground transition-colors hover:text-accent"
            >
              {featuredStory.ctaText}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden lg:col-span-7 lg:aspect-[5/4]">
            <Image
              src={featuredStory.image}
              alt={featuredStory.title.replace("\n", " ")}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
