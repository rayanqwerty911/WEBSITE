import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface Testimonial {
  name: string;
  date: string;
  text: string;
}

const ITEMS: Testimonial[] = [
  {
    name: "Inxy",
    date: "03/06/2025",
    text: "Feeding the fam. Saved over 40% with EatPlug—same delivery, just cheaper.",
  },
  {
    name: "Sofia",
    date: "02/21/2025",
    text: "Group order for 5 people. Paste link, done. Bill dropped by $28.",
  },
  {
    name: "Marcus",
    date: "01/18/2025",
    text: "Weekly takeout is back on the menu. Transparent pricing is clutch.",
  },
  {
    name: "Priya",
    date: "12/04/2024",
    text: "Placed direct with our local spot—support restaurants and save money.",
  },
];

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  return (
    <section id="testimonials" className="scroll-mt-24 bg-gradient-to-b from-background to-sky-50/50 py-20 dark:to-violet-900/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center rounded-full bg-emerald-100/0 px-3 py-1 text-xs font-semibold text-foreground/70 ring-1 ring-inset ring-muted">
            CUSTOMER TESTIMONIALS
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">What Our Customers Say</h2>
          <p className="mt-2 text-muted-foreground">Real savings. Real food. Real people.</p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm shadow-sm ring-1 ring-inset ring-muted dark:bg-card">
            <span className="inline-flex items-center gap-1 text-emerald-600">
              <Star className="h-4 w-4 fill-yellow-400 stroke-yellow-400" />
              <Star className="h-4 w-4 fill-yellow-400 stroke-yellow-400" />
              <Star className="h-4 w-4 fill-yellow-400 stroke-yellow-400" />
              <Star className="h-4 w-4 fill-yellow-400 stroke-yellow-400" />
              <Star className="h-4 w-4 stroke-yellow-400" />
            </span>
            <span className="text-sm text-muted-foreground">4.2/5 from 2,000+ reviews</span>
          </div>
        </div>

        <div className="mt-10 overflow-hidden" ref={emblaRef}>
          <div className="-ml-4 flex">
            {ITEMS.map((t, i) => (
              <div key={i} className="min-w-0 shrink-0 grow-0 basis-full pl-4 md:basis-1/2 lg:basis-1/3">
                <figure className="relative h-full rounded-2xl border bg-card p-0 shadow-sm">
                  <div className="h-40 w-full rounded-t-2xl bg-gradient-to-br from-sky-100 via-indigo-100 to-violet-100 dark:from-sky-900/20 dark:via-indigo-900/20 dark:to-violet-900/20" />
                  <div className="p-5">
                    <figcaption className="text-sm font-semibold text-foreground">{t.name}</figcaption>
                    <div className="text-xs text-muted-foreground">{t.date}</div>
                    <blockquote className="mt-3 text-sm leading-relaxed">{t.text}</blockquote>
                    <div className="mt-4 inline-flex rounded-full bg-sky-100 px-2 py-0.5 text-[11px] font-semibold text-sky-800 ring-1 ring-inset ring-sky-200 dark:bg-sky-900/40 dark:text-sky-100">40% off with EatPlug</div>
                  </div>
                </figure>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {ITEMS.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => emblaApi?.scrollTo(i)}
              className={cn(
                "h-2.5 w-2.5 rounded-full transition",
                selectedIndex === i ? "bg-sky-600" : "bg-muted hover:bg-foreground/30",
              )}
            />
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <a href="#" className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-semibold shadow-sm transition hover:bg-muted">
            View All Reviews on Trustpilot
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
          </a>
        </div>
      </div>
    </section>
  );
}
