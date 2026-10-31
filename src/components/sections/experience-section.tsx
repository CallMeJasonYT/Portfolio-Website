"use client";

import { ReactElement, useState } from "react";
import { motion } from "motion/react";
import { appConfig } from "@/app/config";
import { ExperienceCategory as ExperienceCategoryType } from "@/types/app-config";

const ExperienceSection = (): ReactElement => {
  const experienceCategories = Object.keys(
    appConfig.experience,
  ) as ExperienceCategoryType[];

  const [activeCategory, setActiveCategory] = useState<ExperienceCategoryType>(
    experienceCategories[0],
  );

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-20"
    >
      <div className="container flex flex-col gap-10">
        {/* Header and category buttons */}
        <motion.div
          className="flex flex-col gap-3 max-w-xl"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <h2 id="experience-heading" className="text-3xl font-bold text-white">
            Experience
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            My work and education, most recent first.
          </p>

          <div className="flex flex-wrap gap-2 mt-2">
            {experienceCategories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-xl border text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                  activeCategory === category
                    ? "bg-primary/60 text-primary-foreground border-transparent"
                    : "bg-secondary/20 text-muted-foreground border-border hover:bg-secondary/30"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Timeline */}
        <ol className="space-y-12">
          {appConfig.experience[activeCategory]?.map((item, index) => (
            <motion.li
              key={`${activeCategory}-${index}`}
              className="relative ml-4 pl-10 md:pl-14 border-l-2 border-primary/30"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              {item.icon ? (
                <div className="absolute -left-[24px] top-0 h-12 w-12 rounded-full bg-white border border-primary shadow-lg overflow-hidden">
                  <img
                    src={item.icon}
                    alt=""
                    className="h-full w-full object-contain p-1.5"
                  />
                </div>
              ) : (
                <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-primary" />
              )}

              <h3 className="text-xl font-bold text-white">
                {item.role || item.degree}
              </h3>
              <p className="text-lg font-medium text-primary">
                {item.institution}
              </p>

              <p className="mt-1 text-sm text-muted-foreground">
                <span className="inline-block mr-4">{item.timeframe}</span>
                {item.location && (
                  <span className="inline-block mr-4">{item.location}</span>
                )}
                {item.grade && (
                  <span className="inline-block">Grade: {item.grade}</span>
                )}
              </p>

              {item.description && (
                <p className="mt-3 max-w-prose leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              )}
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ExperienceSection;
