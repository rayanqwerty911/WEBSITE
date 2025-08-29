import React from "react";

type Logo = { name: string; src: string };

const logos: Logo[] = [
  { name: "Boston College", src: "https://cdn.builder.io/api/v1/image/assets%2F5ce87121c87f48aa8ba69b3550596169%2Fad34300450d54c23a66d0bb0a6b6651c?format=webp&width=800" },
  { name: "Boston University", src: "https://cdn.builder.io/o/assets%2F5ce87121c87f48aa8ba69b3550596169%2F530f88e2bd52412f8ec28b6338bd3759?alt=media&token=538b98ac-0bcd-4748-abd2-7f6a50586bb4&apiKey=5ce87121c87f48aa8ba69b3550596169" },
  { name: "University logo", src: "https://cdn.builder.io/o/assets%2F5ce87121c87f48aa8ba69b3550596169%2Fb651752a08034d1889e157d3fa414353?alt=media&token=cd9028bc-1b2b-46e2-b1f2-69e7d88ed859&apiKey=5ce87121c87f48aa8ba69b3550596169" },
  { name: "University logo", src: "https://cdn.builder.io/o/assets%2F5ce87121c87f48aa8ba69b3550596169%2Fd275d58fc82548f2a6c44cf667a0e6eb?alt=media&token=e3073284-1f68-4a0a-93ef-57241e424c3b&apiKey=5ce87121c87f48aa8ba69b3550596169" },
  { name: "University logo", src: "https://cdn.builder.io/o/assets%2F5ce87121c87f48aa8ba69b3550596169%2F95486889f77d487dbaf337cfbce3f251?alt=media&token=a5453b69-7856-451f-9046-8db25e6c1018&apiKey=5ce87121c87f48aa8ba69b3550596169" },
  { name: "University logo", src: "https://cdn.builder.io/o/assets%2F5ce87121c87f48aa8ba69b3550596169%2F04ae1b0244924daaaa97d24a288bbf6d?alt=media&token=0bccc60a-7cb6-4e8a-adcf-456c4f7d76c4&apiKey=5ce87121c87f48aa8ba69b3550596169" },
  { name: "University logo", src: "https://cdn.builder.io/o/assets%2F5ce87121c87f48aa8ba69b3550596169%2F3998f2c80204439f99c9428966eb9b9b?alt=media&token=073edac2-dfe1-4443-abb1-3515ec9a7b51&apiKey=5ce87121c87f48aa8ba69b3550596169" },
];

function LogoTile({ name, src }: Logo) {
  return (
    <div className="flex h-16 w-28 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-inset ring-muted dark:bg-background sm:h-20 sm:w-36">
      <img
        src={src}
        alt={name}
        loading="lazy"
        decoding="async"
        className="h-10 w-auto object-contain sm:h-12"
      />
    </div>
  );
}

export default function UniversityTicker() {
  return (
    <div className="mt-8">
      <p className="mb-3 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">Trusted by students at</p>
      <div className="relative mask-edge">
        <div className="marquee overflow-hidden">
          <div className="marquee-track animate-marquee">
            {logos.map((l) => (
              <LogoTile key={l.src} {...l} />
            ))}
          </div>
          <div className="marquee-track animate-marquee marquee-track-2" aria-hidden>
            {logos.map((l) => (
              <LogoTile key={l.src + "-dup"} {...l} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
