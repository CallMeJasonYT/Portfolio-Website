"use client";

import { motion, type Variants } from "motion/react";
import Link from "next/link";
import { ReactElement } from "react";
import { appConfig } from "@/app/config";
import SimpleTooltip from "@/components/simple-tooltip";
import { type SocialConfig } from "@/types/app-config";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

const AboutSection = (): ReactElement => (
  <section id="about" className="pt-0 pb-20 flex items-start">
    <motion.div
      className="flex flex-col gap-6"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {/* Name and role */}
      <div className="flex flex-col gap-3">
        <motion.h1
          variants={item}
          className="text-4xl md:text-6xl font-bold tracking-tight text-white"
        >
          I&apos;m Jason Pavlopoulos
        </motion.h1>
        <motion.p
          variants={item}
          className="text-lg md:text-xl font-medium text-primary/90"
        >
          Full Stack Software Engineer
        </motion.p>
      </div>

      {/* Bio */}
      <motion.p
        variants={item}
        className="max-w-prose text-base md:text-lg leading-relaxed text-muted-foreground"
      >
        {appConfig.about}
      </motion.p>

      {/* Links */}
      <div className="flex flex-wrap gap-2 items-center">
        {Object.values(appConfig.socials).map((social) => (
          <SocialLink key={social.href} social={social} />
        ))}
      </div>
    </motion.div>
  </section>
);

const SocialLink = ({ social }: { social: SocialConfig }): ReactElement => {
  const isPdf = social.href.endsWith(".pdf");
  const opensInNewTab = social.href.startsWith("http") || isPdf;

  const base =
    "px-3.5 py-2 flex gap-2 items-center text-sm font-medium rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background";
  const variant = isPdf
    ? "bg-primary/70 text-primary-foreground border-transparent hover:bg-primary/90"
    : "text-white/90 bg-background/80 border-border hover:bg-zinc-900/55 hover:text-primary";

  return (
    <motion.div variants={item}>
      <SimpleTooltip content={social.tooltip} side="bottom">
        <Link
          className={`${base} ${variant}`}
          href={social.href}
          target={opensInNewTab ? "_blank" : undefined}
          rel={opensInNewTab ? "noopener noreferrer" : undefined}
          draggable={false}
        >
          <social.icon className="size-4" />
          <span>{social.name}</span>
        </Link>
      </SimpleTooltip>
    </motion.div>
  );
};

export default AboutSection;
