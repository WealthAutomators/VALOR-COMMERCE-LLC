import { testimonials } from "@/data/testimonials";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/star-rating";

export function CustomerReviews() {
  const featured = testimonials[0];
  const others = testimonials.slice(1, 5);

  return (
    <section className="border-y border-border bg-card py-16 md:py-24">
      <Container>
        <div className="mb-12 max-w-xl">
          <p className="text-[11px] font-semibold tracking-[0.3em] text-secondary uppercase">Stories</p>
          <h2 className="mt-3 font-serif text-3xl tracking-tight md:text-5xl">CUSTOMER STORIES</h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <article className="border border-border bg-background p-8 md:p-12 lg:col-span-7">
            <StarRating rating={featured.rating} showCount={false} size="md" />
            <blockquote className="mt-6 font-serif text-2xl leading-snug tracking-tight text-foreground md:text-3xl lg:text-4xl">
              &ldquo;{featured.text}&rdquo;
            </blockquote>
            <div className="mt-8 flex flex-wrap items-end justify-between gap-3 border-t border-border pt-6">
              <div>
                <p className="text-sm font-semibold">{featured.name}</p>
                <p className="text-xs text-muted-foreground">{featured.location}</p>
              </div>
              {featured.product && (
                <p className="text-xs tracking-wide text-secondary uppercase">{featured.product}</p>
              )}
            </div>
          </article>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {others.map((t) => (
              <article key={t.id} className="border border-border bg-background p-6">
                <StarRating rating={t.rating} showCount={false} size="sm" />
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                <div className="mt-4 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-sm font-medium">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.location}</p>
                  </div>
                  {t.product && (
                    <p className="max-w-[40%] text-right text-[10px] tracking-wide text-secondary uppercase">
                      {t.product}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
