import { createFileRoute } from "@tanstack/react-router";

import { WaitlistForm } from "@/components/site/WaitlistForm";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PRODUCT_LABEL, bundle, faqs, heroImage, products, type Product } from "@/data/products";

const DESCRIPTION =
  "Slow-rise desk companions & tactile pocket charms crafted for instant calm. Batch 1 pre-order is live.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Puff & Press — Tiny comfort objects for busy days" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Puff & Press — Tiny comfort objects for busy days" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const preorderButton =
  "inline-flex h-11 w-full items-center justify-center rounded-full bg-primary px-5 text-sm font-medium tracking-wide text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function Index() {
  return (
    <div id="home" className="min-h-screen bg-background text-foreground">
      <p className="bg-primary px-4 py-2.5 text-center text-xs font-medium tracking-wide text-primary-foreground sm:text-sm">
        Batch 1 Pre-order is LIVE ✨ Free Pip charm on orders over $40
      </p>

      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:h-16 sm:px-8">
          <a href="#home" className="font-serif text-xl tracking-tight sm:text-2xl">
            Puff <span className="italic">&</span> Press
          </a>
          <nav aria-label="Main" className="flex items-center gap-5 text-sm sm:gap-8">
            <a href="#home" className="transition-opacity hover:opacity-60">
              Home
            </a>
            <a href="#shop" className="transition-opacity hover:opacity-60">
              Shop
            </a>
            <a href="#faq" className="transition-opacity hover:opacity-60">
              FAQ
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 pb-16 pt-10 sm:px-8 md:grid-cols-2 md:gap-14 md:pb-24 md:pt-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
              Batch 1 · Made to order
            </p>
            <h1 className="mt-4 text-[2.6rem] leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Tiny comfort objects for <span className="italic">busy days.</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
              Slow-rise desk companions & tactile pocket charms crafted for instant calm. Zero
              calories, maximum cozy.
            </p>
            <a
              href="#shop"
              className="mt-8 inline-flex h-13 items-center justify-center rounded-full bg-primary px-9 py-4 text-sm font-medium tracking-wide text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Shop Batch 1
            </a>
          </div>
          <div>
            <div className="overflow-hidden rounded-[2rem] bg-oatmeal shadow-soft">
              <img
                src={heroImage}
                alt="Pink frosting donut squishy with a pink star and bell charm on cream linen"
                width={864}
                height={1152}
                fetchPriority="high"
                className="aspect-square w-full object-cover md:aspect-[4/5]"
              />
            </div>
          </div>
        </section>

        <section id="shop" className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 md:pb-28">
          <div className="mb-8 text-center md:mb-12">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
              The Mini Boutique
            </p>
            <h2 className="mt-3 text-4xl tracking-tight sm:text-5xl">Shop Batch 1</h2>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
            <BundleCard />
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="bg-blush-soft">
          <div className="mx-auto max-w-2xl px-5 py-20 text-center sm:px-8 md:py-28">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
              Our story
            </p>
            <h2 className="mt-3 text-4xl tracking-tight sm:text-5xl">Small, soft, on purpose.</h2>
            <p className="mt-6 text-base leading-relaxed text-foreground/80 sm:text-lg">
              Puff & Press creates tiny, tactile comfort objects designed to break up overwhelming
              workdays. Zero medical claims, zero calories—just clean aesthetic desk art and
              satisfying sensory calm. Each Batch 1 drop is made to order in small quantities.
            </p>
            <div className="mx-auto mt-12 max-w-lg">
              <p className="mb-5 font-serif text-xl leading-snug sm:text-2xl">
                Join the Puff & Press list for Batch 1 drops & secret charms.
              </p>
              <WaitlistForm />
            </div>
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-2xl px-5 py-20 sm:px-8 md:py-28">
          <h2 className="text-center text-4xl tracking-tight sm:text-5xl">FAQ</h2>
          <Accordion type="single" collapsible className="mt-8">
            {faqs.map((item) => (
              <AccordionItem key={item.q} value={item.q}>
                <AccordionTrigger className="py-5 text-left font-serif text-lg hover:no-underline sm:text-xl">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </main>

      <footer className="border-t border-border px-5 py-10 text-center">
        <p className="font-serif text-xl">
          Puff <span className="italic">&</span> Press
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Puff & Press. Not edible. Not a toy for young children.
        </p>
      </footer>
    </div>
  );
}

function BundleCard() {
  return (
    <article className="col-span-2 grid overflow-hidden rounded-[1.75rem] bg-oatmeal shadow-soft md:grid-cols-2 lg:col-span-4">
      <div className="grid grid-cols-3 gap-1.5 p-1.5 md:gap-2 md:p-2">
        {bundle.images.map((image) => (
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            width={864}
            height={1152}
            loading="lazy"
            className="aspect-[3/4] h-full w-full rounded-[1.25rem] object-cover"
          />
        ))}
      </div>
      <div className="flex flex-col justify-center px-6 pb-7 pt-5 md:px-10 md:py-10">
        <span className="inline-flex w-fit rounded-full bg-blush px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em]">
          {bundle.badge}
        </span>
        <h3 className="mt-4 text-3xl leading-tight tracking-tight sm:text-4xl">{bundle.title}</h3>
        <p className="mt-3 flex items-baseline gap-3">
          <span className="text-2xl font-semibold">{bundle.price}</span>
          <s className="text-base text-muted-foreground">{bundle.compareAt}</s>
        </p>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-foreground/80 sm:text-base">
          {bundle.description}
        </p>
        <a
          href={bundle.paymentLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Pre-order Now: ${bundle.title}`}
          className={`${preorderButton} mt-6 sm:w-fit sm:px-9`}
        >
          Pre-order Now
        </a>
      </div>
    </article>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <article className="flex min-w-0 flex-col">
      <div className="overflow-hidden rounded-[1.25rem] bg-oatmeal">
        <img
          src={product.image}
          alt={product.title}
          width={864}
          height={1152}
          loading="lazy"
          className="aspect-[3/4] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
        />
      </div>
      <p className="mt-3 text-[0.62rem] font-medium uppercase leading-snug tracking-[0.12em] text-muted-foreground sm:text-[0.68rem]">
        {PRODUCT_LABEL}
      </p>
      <h3 className="mt-1.5 text-lg leading-snug sm:text-xl">{product.title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{product.note}</p>
      <p className="mt-auto flex flex-wrap items-baseline gap-x-2 pt-3">
        <span className="text-base font-semibold">{product.price}</span>
        {product.priceNote && (
          <span className="text-xs text-muted-foreground">({product.priceNote})</span>
        )}
      </p>
      <a
        href={product.paymentLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Pre-order Now: ${product.title}`}
        className={`${preorderButton} mt-3`}
      >
        Pre-order Now
      </a>
    </article>
  );
}
