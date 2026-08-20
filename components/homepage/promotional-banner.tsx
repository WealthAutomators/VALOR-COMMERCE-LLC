import Link from "next/link";
import { promotionalBanner } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function PromotionalBanner() {
  return (
    <section className="bg-primary py-20 md:py-28">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-4xl tracking-tight text-secondary md:text-6xl lg:text-7xl">
            {promotionalBanner.title}
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-base text-white/70 md:text-lg">
            {promotionalBanner.description}
          </p>
          <Button asChild size="lg" variant="secondary" className="mt-10">
            <Link href={promotionalBanner.buttonLink}>{promotionalBanner.buttonText}</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
