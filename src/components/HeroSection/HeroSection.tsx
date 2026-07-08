import Image from "next/image";
import { heroImage } from "@/data/landing";
import { PrimaryLink } from "@/components/PrimaryLink/PrimaryLink";

export function HeroSection() {
  return (
    <section id="top" className="relative min-h-screen pt-28 md:pt-36">
      <div className="section-shell grid items-center gap-12 pb-12 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="relative z-10">
          <h1 className="reveal reveal-delay-1 max-w-3xl text-display-1 font-semibold leading-[0.9] tracking-normal">
            Skin that feels cared for, not corrected.
          </h1>
          <p className="reveal reveal-delay-2 mt-6 max-w-2xl text-body-large leading-relaxed text-muted-foreground">
            Luma Botanicals pairs gentle plant actives with airy textures for a
            simple ritual that hydrates, softens, and restores balance to
            sensitive skin.
          </p>
          <div className="reveal reveal-delay-3 mt-8 flex flex-col gap-3 sm:flex-row">
            <PrimaryLink href="#bundles">Build your ritual</PrimaryLink>
            <PrimaryLink href="#ingredients" variant="secondary">
              See ingredients
            </PrimaryLink>
          </div>
          <div className="mt-10 max-w-xl flex justify-center md:grid  grid-cols-3 gap-3">
            {["Vegan", "Cruelty-free", "Fragrance-free"].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-border bg-card/60 px-3 py-4 text-center text-sm font-semibold text-muted-foreground"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-8 top-16 hidden h-28 w-28 rounded-full bg-honey/35 blur-3xl md:block" />
          <div className="absolute -right-6 bottom-8 hidden h-40 w-40 rounded-full bg-moss/30 blur-3xl md:block" />
          <div className="float-slow hero-image-shadow relative overflow-hidden rounded-[2.5rem] border border-white/70 bg-card">
            <Image
              src={heroImage}
              alt="Luma Botanicals organic skincare serum and cream jar on a warm vanity"
              width={1200}
              height={900}
              className="h-[520px] w-full object-cover sm:h-[640px] lg:h-[720px]"
              priority
            />
            <div className="product-popover absolute bottom-5 left-5 right-5 rounded-[1.5rem] border border-white/70 p-4 text-foreground backdrop-blur-xl sm:left-auto sm:w-80">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold">Daily Ritual Bundle</p>
                <span className="rounded-full bg-primary/12 px-3 py-1 text-xs font-bold text-primary">
                  Save 18%
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Serum, cloud cream, and a calm-skin guide for morning and night.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
