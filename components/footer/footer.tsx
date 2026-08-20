import Link from "next/link";
import { company } from "@/data/company";
import { footerLinks, paymentMethods } from "@/data/navigation";
import { Container } from "@/components/ui/container";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-primary text-white">
      <Container className="py-16 md:py-20">
        <div className="mb-12 max-w-md">
          <p className="font-serif text-2xl tracking-[0.2em]">VALOR COMMERCE</p>
          <p className="mt-4 text-sm leading-relaxed text-white/65">{company.description}</p>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <h3 className="mb-4 text-[11px] font-semibold tracking-[0.2em] text-secondary uppercase">Shop</h3>
            <ul className="space-y-2.5">
              {footerLinks.shop.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-white/70 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-[11px] font-semibold tracking-[0.2em] text-secondary uppercase">Collections</h3>
            <ul className="space-y-2.5">
              {footerLinks.collections.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-white/70 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-[11px] font-semibold tracking-[0.2em] text-secondary uppercase">Customer Care</h3>
            <ul className="space-y-2.5">
              {footerLinks.customerCare.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-white/70 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-[11px] font-semibold tracking-[0.2em] text-secondary uppercase">Policies</h3>
            <ul className="space-y-2.5">
              {footerLinks.policies.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-white/70 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="mb-4 mt-8 text-[11px] font-semibold tracking-[0.2em] text-secondary uppercase">Company</h3>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-white/70 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-[11px] font-semibold tracking-[0.2em] text-secondary uppercase">Contact</h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li className="font-medium text-white">{company.name}</li>
              <li>
                <a href={`mailto:${company.email}`} className="transition-colors hover:text-secondary">
                  {company.email}
                </a>
              </li>
              <li>
                {company.address.street}
                <br />
                {company.address.city}, {company.address.state} {company.address.zip}
              </li>
            </ul>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-xs text-white/50">{company.copyright}</p>
          <div className="flex items-center gap-2 opacity-80">
            {paymentMethods.map((method) => (
              <Image key={method.name} src={method.icon} alt={method.name} width={40} height={28} />
            ))}
          </div>
        </Container>
      </div>
    </footer>
  );
}
