import { Check, Chrome, ShoppingCart, Link2, Zap, ShieldCheck, Store } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Testimonials from "@/components/Testimonials";
import UniversityTicker from "@/components/UniversityTicker";

export default function Index() {
  return (
    <main id="home" className="relative">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-sky-50 via-transparent to-transparent dark:from-violet-900/20" />
          <div className="absolute -left-40 top-[-10%] h-[480px] w-[480px] rounded-full bg-sky-400/20 blur-3xl" />
          <div className="absolute -right-40 top-[20%] h-[520px] w-[520px] rounded-full bg-violet-500/10 blur-3xl" />
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800 ring-1 ring-inset ring-sky-200 dark:bg-sky-900/40 dark:text-sky-100 dark:ring-sky-800">Save 40–50% on delivery</span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-6xl">
              Save up to 50% on food delivery
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              EatPlug bypasses marketplace fees by placing your cart directly with the restaurant. Same food, same delivery—without the 20–40% platform markup. Paste your cart, we handle the rest.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#download"
                className="group inline-flex items-center rounded-full bg-gradient-to-br from-sky-500 to-violet-600 px-6 py-3 text-base font-semibold text-white shadow-sm shadow-sky-600/30 transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-sky-500/50"
              >
                <Chrome className="mr-2 h-5 w-5" /> Get the free extension
              </a>
              <a href="#how-it-works" className="inline-flex items-center rounded-full px-6 py-3 text-base font-semibold text-sky-700 ring-1 ring-inset ring-sky-200 transition hover:bg-sky-50 dark:text-sky-300 dark:ring-sky-800/60 dark:hover:bg-sky-900/30">
                See how it works
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                { value: "40%+", label: "Average savings" },
                { value: "2,000+", label: "Partner restaurants" },
                { value: "10k+", label: "Orders processed" },
                { value: "100%", label: "Free forever" },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl border bg-card p-4 text-center">
                  <div className="text-2xl font-bold text-foreground">{s.value}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>

            <UniversityTicker />
          </div>

          {/* Visual */}
          <div id="how-it-works" className="scroll-mt-24 mx-auto mt-14 max-w-6xl">
            <div className="relative rounded-2xl border bg-gradient-to-br from-white to-sky-50 p-6 shadow-sm dark:from-background dark:to-violet-900/10">
              <div className="mb-6 text-center">
                <div className="inline-flex items-center rounded-full bg-sky-100 px-2.5 py-1 text-[11px] font-semibold text-sky-800 ring-1 ring-inset ring-sky-200 dark:bg-sky-900/40 dark:text-sky-100">SAVE 40% ON EVERY ORDER</div>
                <h3 className="mt-3 text-2xl font-bold sm:text-3xl">Here's how EatPlug works</h3>
                <p className="mt-1 text-sm text-muted-foreground">Simple steps to start saving on every order.</p>
                <div className="mx-auto mt-4 flex max-w-3xl items-center gap-3 px-2">
                  <div className="h-1.5 w-full rounded-full bg-muted">
                    <div className="h-1.5 w-full rounded-full bg-gradient-to-r from-sky-500 via-indigo-500 to-violet-600" />
                  </div>
                  <div className="text-sm font-bold text-foreground">4 Steps</div>
                </div>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-xl border bg-card p-5">
                  <div className="grid grid-cols-[40px,1fr] items-start gap-4">
                    <div className="grid h-10 w-10 place-items-center rounded-full bg-sky-600 text-sm font-bold text-white shadow-sm ring-1 ring-inset ring-sky-700/20">1</div>
                    <div>
                      <div className="font-semibold">Create a cart</div>
                      <div className="mt-1 text-sm text-muted-foreground">On your favorite delivery app - just like normal.</div>
                    <div className="mt-2 inline-flex items-center gap-2 text-xs text-emerald-600"><Check className="h-4 w-4" /><span>Easy — just like normal</span></div>
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-[40px,1fr] items-start gap-4">
                    <div className="grid h-10 w-10 place-items-center rounded-full bg-sky-600 text-sm font-bold text-white shadow-sm ring-1 ring-inset ring-sky-700/20">2</div>
                    <div>
                      <div className="font-semibold">Share with us</div>
                      <div className="mt-1 text-sm text-muted-foreground">Paste your cart or group-order link.</div>
                    <div className="mt-2 inline-flex items-center gap-2 text-xs text-sky-700"><Link2 className="h-4 w-4" /><span>Copy & paste — 10 seconds</span></div>
                    </div>
                  </div>
                </div>
                <div className="rounded-xl border bg-amber-50 p-5 ring-1 ring-amber-200">
                  <div className="grid grid-cols-[40px,1fr] items-start gap-4">
                    <div className="grid h-10 w-10 place-items-center rounded-full bg-sky-600 text-sm font-bold text-white shadow-sm ring-1 ring-inset ring-sky-700/20">3</div>
                    <div>
                      <div className="inline-flex items-center gap-2 font-semibold">We place direct <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800 ring-1 ring-inset ring-amber-200">SAVINGS</span></div>
                      <div className="mt-1 text-sm text-muted-foreground">We bypass marketplace fees by ordering directly with the restaurant.</div>
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-[40px,1fr] items-start gap-4">
                    <div className="grid h-10 w-10 place-items-center rounded-full bg-sky-600 text-sm font-bold text-white shadow-sm ring-1 ring-inset ring-sky-700/20">4</div>
                    <div>
                      <div className="font-semibold">Track & enjoy</div>
                      <div className="mt-1 text-sm text-muted-foreground">Same delivery, bigger savings. We'll keep you updated.</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative mt-6 rounded-xl border bg-gradient-to-br from-amber-50 to-white p-5 dark:from-amber-950/20">
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row">
                  <div>
                    <div className="text-sm font-semibold">The Secret to 40% Savings</div>
                    <p className="mt-1 text-sm text-muted-foreground">Marketplaces charge restaurants 20–40% on every order. We route your order direct so restaurants keep more—and you pay less.</p>
                  </div>
                  <div className="mt-3 grid w-full place-items-center rounded-lg bg-white p-4 text-center shadow-sm ring-1 ring-inset ring-muted sm:absolute sm:right-4 sm:top-1/2 sm:w-48 sm:-translate-y-1/2 sm:place-items-center">
                    <div className="text-xs text-muted-foreground">Your Savings</div>
                    <div className="mt-1 text-2xl font-extrabold text-foreground">$13.59</div>
                    <div className="text-[11px] text-muted-foreground">per order (avg)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works-legacy" className="hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">How it works</h2>
            <p className="mt-3 text-muted-foreground">Simple steps to start saving on every order.</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: <ShoppingCart className="h-5 w-5" />, title: "Create a cart", desc: "On Uber Eats, DoorDash, Grubhub—just like normal." },
              { icon: <Link2 className="h-5 w-5" />, title: "Share your link", desc: "Paste your cart or group-order link to EatPlug." },
              { icon: <Zap className="h-5 w-5" />, title: "We place direct", desc: "We bypass marketplace fees by ordering directly with the restaurant." },
            ].map((step, i) => (
              <div key={i} className="relative rounded-2xl border bg-card p-6">
                <div className="absolute -top-3 left-6 inline-flex h-8 w-8 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white shadow-sm shadow-sky-700/20">{i + 1}</div>
                <div className="mt-2 flex items-center gap-3 text-sky-700 dark:text-sky-300">
                  {step.icon}
                  <h3 className="text-base font-semibold text-foreground">{step.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-24 bg-gradient-to-b from-background to-sky-50/60 py-20 dark:to-violet-900/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Everything you need to save more</h2>
            <p className="mt-3 text-muted-foreground">Direct‑order technology built to cut delivery markups.</p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Direct‑order engine", desc: "We route orders straight to restaurants to remove marketplace commissions." },
              { title: "Cart & group-order import", desc: "Paste your cart URL—no manual re‑entry required." },
              { title: "Transparent pricing", desc: "Real costs, line‑item fees, and your savings shown up front." },
              { title: "Secure by default", desc: "Encrypted link processing and safe checkout flows." },
              { title: "Works with top apps", desc: "Uber Eats, DoorDash, Grubhub and more." },
              { title: "Free forever", desc: "We fund operations through partner relationships—not by selling data." },
            ].map((f) => (
              <div key={f.title} className="group rounded-2xl border bg-card p-6 shadow-sm transition hover:shadow-md">
                <div className="flex items-start gap-3">
                  <div className="mt-1 rounded-lg bg-sky-600/10 p-2 text-sky-700 ring-1 ring-inset ring-sky-600/20 dark:text-sky-300">
                    <Check className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{f.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Download */}
      <section id="download" className="scroll-mt-24 bg-gradient-to-b from-sky-50/80 to-background py-20 dark:from-violet-900/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Get the free extension</h2>
            <p className="mt-3 text-muted-foreground">Works on Chrome, Edge, Brave, and any Chromium‑based browser.</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-xl border bg-card px-5 py-3 text-sm font-semibold shadow-sm transition hover:bg-muted"
              >
                <svg aria-hidden viewBox="0 0 48 48" className="h-5 w-5"><defs><radialGradient id="a" cx="19.38" cy="32.267" r="33.292" gradientUnits="userSpaceOnUse"><stop offset=".128" stopColor="#0f9d58"/><stop offset=".363" stopColor="#108e57"/><stop offset=".748" stopColor="#137a56"/><stop offset="1" stopColor="#156e55"/></radialGradient></defs><path fill="#db4437" d="M23.5 10h18.67C40 5 34 2 28 2c-2.68 0-5.25.54-7.62 1.53C21.97 5.73 23.5 7.73 23.5 10z"/><path fill="#0f9d58" d="M22.06 3.53C19.7 4.52 17.54 6 15.73 8.02l5.97 10.35c1.06-1.86 3.05-3.13 5.33-3.13h15.14C41.5 15.24 40 12.8 38.17 10H23.5c0-2.27-1.53-4.27-3.44-6.47z"/><path fill="#ffcd40" d="M46 24c0-4.7-1.5-9.06-4.06-12.67H26c2.28 0 4.27 1.26 5.33 3.13h14.45C45.5 17.33 47 20.55 47 24c0 12.15-9.85 22-22 22V24h21z"/><path fill="#4285f4" d="M25 46C12.85 46 3 36.15 3 24c0-3.45.86-6.69 2.38-9.53h13.66C16.54 16 16 19.5 16 23.5S20.5 33 25 33s9-4.5 9-9.5c0-4.3-.15-7.5-3.1-9.5l-2-3-3.57-6.18C15.4 9.07 7.5 20.5 7.5 23.5h8c0-8 4.5-12 9.5-12s9.5 4 9.5 12-4.5 12-9.5 12S16 31.5 16 23.5 20.5 15.5 25 15.5 33.5 23.5 33.5 23.5 29 35.5 25 35.5 16 31.5 16 23.5h-8C8 35.65 15.63 46 25 46z"/><circle cx="24" cy="24" r="7" fill="#fff"/></svg>
                <span>Add to Chrome</span>
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-xl border bg-card px-5 py-3 text-sm font-semibold shadow-sm transition hover:bg-muted"
              >
                <svg aria-hidden viewBox="0 0 64 64" className="h-5 w-5"><linearGradient id="b" x1="7.3" x2="58.9" y1="16.7" y2="55.7" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#0c59a4"/><stop offset=".4" stopColor="#114a8b"/><stop offset=".8" stopColor="#1b3a6d"/><stop offset="1" stopColor="#1e3766"/></linearGradient><path fill="url(#b)" d="M59 24.3C54 10.9 38.9 4.3 25.5 9.3S6 29.4 11 42.7s20.1 20 33.5 15S64 37.6 59 24.3z"/><path fill="#0f9d58" d="M25.5 9.3C12.1 14.3 5.5 29.4 10.5 42.7c1.6 4.2 4.1 7.8 7.3 10.7 1.1-2.3 2.7-5.6 5.2-9.2C30.8 35.5 43.7 24.1 59 24.2c-5-13.4-20.1-20-33.5-15z"/><path fill="#fbbc05" d="M56.1 41.5c-2.1 4.9-5.5 9-9.7 12.1 6.2-1.4 11.6-5.7 14.3-12-1.5-.1-3 .1-4.6-.1z"/></svg>
                <span>Add to Edge</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 border-t bg-background py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">Frequently asked questions</h2>
          <Accordion type="single" collapsible className="mt-8 w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>What is EatPlug?</AccordionTrigger>
              <AccordionContent>
                EatPlug is a direct‑order coordination service. You build a cart on your favorite delivery app and paste the link—we route the order directly to the restaurant, cutting out marketplace commissions.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>How do you save me money?</AccordionTrigger>
              <AccordionContent>
                Traditional platforms charge restaurants 20–40% per order. By placing orders directly with merchants, they keep more of each sale and pass savings to you—often 40%+ off the total.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>Is my payment information secure?</AccordionTrigger>
              <AccordionContent>
                Yes. We use encrypted link processing and secure checkouts. We do not sell personal data—ever.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Bottom CTA banner */}
      <section className="border-t bg-gradient-to-r from-sky-600 to-violet-600 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <h3 className="text-center text-2xl font-bold sm:text-left">Start saving up to 50% on your next order</h3>
          <a href="#download" className="rounded-full bg-white/10 px-6 py-3 text-sm font-semibold backdrop-blur transition hover:bg-white/20">Get the free extension</a>
        </div>
      </section>
    </main>
  );
}
