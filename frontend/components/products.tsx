// What Karevo Technologies makes: K-ID now, the Karevo API in version 2
// (v2), and more on the way. Each card has one 3D object from its world (rose for identity,
// peach for records, sand for time) and a tag that says where it stands.

import Image from "next/image";
import Link from "next/link";
import { ART, type ArtImage } from "@/lib/art";
import { cn } from "@/lib/cn";
import { WHATSAPP_URL } from "@/lib/site";
import { Icon, type IconName } from "./icons";
import { SectionHeading } from "./layout";
import { Reveal } from "./reveal";
import { StatusTag, type TagVariant } from "./status-tag";

type Product = {
  name: string;
  tag: { variant: TagVariant; icon: IconName; label: string };
  body: string;
  art: ArtImage;
  tint: string;
  link?: { label: string; href: string; external?: boolean };
};

const PRODUCTS: Product[] = [
  {
    name: "K-ID",
    tag: { variant: "success", icon: "check", label: "Available now" },
    body: "Your health ID for life. All your hospital records in one place on your phone, and you decide who sees them.",
    art: ART["icon-id"],
    tint: "bg-tint-rose",
    link: { label: "Learn about K-ID", href: "/k-id" },
  },
  {
    name: "Karevo API",
    tag: { variant: "info", icon: "repeat", label: "v2" },
    body: "Existing hospital software (EHRs), telemedicine apps and insurers verify a K\u2011ID, request records with consent and send new records back, without leaving their own product.",
    art: ART["icon-folder"],
    tint: "bg-tint-peach",
  },
  {
    name: "More on the way",
    tag: { variant: "info", icon: "clock", label: "In the works" },
    body: "We are working on more tools for patients, hospitals and pharmacies. Join our WhatsApp community to hear about them first.",
    art: ART["icon-clock"],
    tint: "bg-tint-sand",
    link: { label: "Join on WhatsApp", href: WHATSAPP_URL, external: true },
  },
];

export function Products({ className }: { className?: string }) {
  return (
    <div className={className}>
      <SectionHeading
        title="One company,"
        accent="building better healthcare"
        lead="Karevo Technologies makes simple tools that fix everyday problems in healthcare, for patients, hospitals and everyone in between. K-ID is the first."
        className="mb-14"
      />
      <ul className="grid gap-5 md:grid-cols-3">
        {PRODUCTS.map((product, index) => (
          <Reveal as="li" inView i={index} key={product.name}>
            <div className={cn("relative flex h-full flex-col items-start gap-4 overflow-hidden rounded-xl p-8", product.tint)}>
              <Image {...product.art} alt="" className="mb-2 h-[104px] w-auto" />
              <StatusTag {...product.tag} />
              <h3 className="font-display text-[26px] font-bold leading-8 tracking-[-0.02em]">{product.name}</h3>
              <p className="type-body text-ink-muted">{product.body}</p>
              {product.link ? (
                <Link
                  href={product.link.href}
                  {...(product.link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="mt-auto inline-flex items-center gap-1 pt-2 font-semibold text-accent hover:underline"
                >
                  {product.link.label}
                  <Icon name={product.link.external ? "arrowUpRight" : "chevronRight"} className="size-4" />
                </Link>
              ) : null}
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
