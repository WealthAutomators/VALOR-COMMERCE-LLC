import Image from "next/image";
import Link from "next/link";
import { valorEditCollections } from "@/data/homepage";
import { Container } from "@/components/ui/container";

export function ShopTheEdit() {
  return (
    <section className="bg-card py-16 md:py-24">
      <Container>
        <div className="mb-12 max-w-xl">
          <p className="text-[11px] font-semibold tracking-[0.3em] text-secondary uppercase">Collections</p>
          <h2 className="mt-3 font-serif text-3xl tracking-tight md:text-5xl">THE VALOR EDIT</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {valorEditCollections.map((collection, index) => (
            <Link
              key={collection.id}
              href={collection.href}
              className={`group relative overflow-hidden ${
                index === 0 ? "md:col-span-2 lg:col-span-2 lg:row-span-2 min-h-[360px]" : "min-h-[220px]"
              }`}
            >
              <Image
                src={collection.image}
                alt={collection.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/75 via-primary/20 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <h3 className="font-serif text-2xl text-white md:text-3xl">{collection.title}</h3>
                <p className="mt-2 text-sm text-white/80">{collection.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
