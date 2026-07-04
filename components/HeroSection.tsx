import Image from "next/image";
import { motion } from "framer-motion";
import { site } from "@/data/site";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-end overflow-hidden pb-8 pt-28 md:pb-10 md:pt-32"
    >
      <div className="mx-auto w-full max-w-376 px-5 md:px-8">
        <div className="relative h-[70svh] min-h-136 overflow-hidden rounded-4xl border border-[rgba(255,255,255,0.34)] shadow-[0_30px_90px_rgba(92,76,66,0.22)]">
          <Image
            src={site.assets.hero.main}
            alt={`${site.brand.name} ana sayfa görseli`}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(248,245,238,0.06),transparent_56%),linear-gradient(to_bottom,rgba(36,28,22,0.1),rgba(36,28,22,0.35))]" />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.18 }}
            className="absolute bottom-6 left-6 max-w-2xl rounded-[1.6rem] border border-[rgba(255,255,255,0.35)] bg-[rgba(248,245,238,0.16)] p-6 shadow-[0_22px_60px_rgba(38,26,18,0.24)] backdrop-blur-xl md:bottom-10 md:left-10 md:p-10"
          >
            <p className="text-[0.75rem] uppercase tracking-[0.22em] text-white/84 md:text-[0.82rem]">
              {site.description.heroTaglineEn}
            </p>
            <h1 className="mt-2 font-display text-5xl leading-[0.95] tracking-[-0.01em] text-white md:text-8xl">
              {site.brand.name}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90 md:text-xl md:leading-relaxed">
              {site.description.heroBodyTr}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
