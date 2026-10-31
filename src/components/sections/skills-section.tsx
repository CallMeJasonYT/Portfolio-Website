"use client";

import { ReactElement } from "react";
import { motion } from "motion/react";
import SkillCard from "@/components/skill-card";
import { appConfig } from "@/app/config";
import { SkillCategory as SkillCategoryType } from "@/types/app-config";

const SkillsSection = (): ReactElement => {
  const skillCategories = Object.keys(appConfig.skills) as SkillCategoryType[];

  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-20">
      <div className="container flex flex-col gap-12">
        {/* Section header */}
        <motion.div
          className="flex flex-col gap-3 max-w-xl"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <h2 id="skills-heading" className="text-3xl font-bold text-white">
            Skills
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            The technologies I use at work and in my own projects.
          </p>
        </motion.div>

        {/* Skills by category */}
        <div className="flex flex-col">
          {skillCategories.map((category) => (
            <div
              key={category}
              className="grid gap-4 py-8 border-t border-border md:grid-cols-[9rem_1fr]"
            >
              <h3 className="text-lg font-medium text-white">{category}</h3>

              <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2">
                {appConfig.skills[category].map((skill, index) => (
                  <SkillCard key={skill.name} skill={skill} index={index} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
