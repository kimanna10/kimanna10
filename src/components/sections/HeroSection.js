"use client";
import { motion } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";

import Link from "next/link";

export default function HeroSection() {
  // const tHero = useTranslations("Hero");

  // const profile = {
  //   name: tHero("title"),
  //   choreo: tHero("choreo"),
  //   dir: tHero("dir"),
  // };

  const t = useTranslations("Nav");

  const locale = useLocale(); // 2. Получаем текущую локаль (например, "ru")

  // Функция для создания правильного пути с учетом языка
  const getLocalizedHref = (href) => {
    return href === "/" ? `/${locale}` : `/${locale}${href}`;
  };

  const links = [
    { name: t("home"), href: "/" },
    { name: t("about"), href: "/about" },
    { name: t("projects"), href: "/projects" },
    { name: t("contacts"), href: "/contacts" },
  ];

  return (
    <section className="relative h-dvh w-full overflow-hidden bg-background">
      {/* Background video */}
      <video
        className={`absolute top-0 left-0 h-full w-full object-cover transition-opacity duration-1200 ease-in-out`}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        webkit-playsinline="true"
      >
        <source
          src="https://res.cloudinary.com/dbqsb90lj/video/upload/v1798157520/main-bg.webm"
          type="video/webm"
        />
      </video>

      <div
        className={`absolute inset-0 bg-background/40 transition-opacity duration-900`}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }} // Чуть меньше
        animate={{ opacity: 1, scale: 1 }} // Полный размер
        transition={{ duration: 0.5, ease: "easeOut" }} // Плавное появление
        // className="relative z-10 flex h-full items-center justify-center text-center"

        className="relative z-10 flex h-full items-end justify-start pb-12 pl-8 md:pb-16 md:pl-16"
      >
        {/* <h1 className="text-foreground font-light tracking-wide">
          <span className="block text-3xl font-semibold uppercase md:text-4xl lg:text-6xl">
            {profile.name}
          </span>
          <span className="mt-4 block text-sm md:text-md lg:text-lg uppercase tracking-[0.17em] text-foreground/80">
            {profile.choreo} | {profile.dir}
          </span>
        </h1> */}

        <nav className="relative z-10 flex flex-col items-start gap-2 text-white">
          {links.map((link, index) => (
            <motion.div
              key={link.href}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.3 }}
              className={`
          ${index === 1 ? "ml-12 md:ml-20" : ""}
          ${index === 2 ? "ml-20 md:ml-28" : ""}
        `}
            >
              <Link
                href={getLocalizedHref(link.href)}
                className="group flex items-center gap-3 cursor-alias "
              >
                <span className="text-[9px] text-white/50">0{index + 1}</span>
                <span className="text-2xl font-light tracking-[0.15em] md:text-4xl text-white/70 uppercase leading-none select-none z-0 hover:text-white">
                  {link.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </nav>
      </motion.div>
    </section>
  );
}
