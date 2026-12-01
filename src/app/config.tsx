import { differenceInYears } from "date-fns";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconMail,
  IconFileCv,
} from "@tabler/icons-react";
import { AppConfig } from "@/types/app-config";

const age = differenceInYears(new Date(), new Date("2002-08-09"));
const experience = differenceInYears(new Date(), new Date("2020-11-10"));

export const appConfig: AppConfig = {
  socials: {
    Linkedin: {
      name: "LinkedIn",
      icon: IconBrandLinkedin,
      tooltip: "Connect with me on LinkedIn",
      href: "https://www.linkedin.com/in/jasonpavlop/",
    },
    Github: {
      name: "GitHub",
      icon: IconBrandGithub,
      tooltip: "Check out my repositories",
      href: "https://github.com/CallMeJasonYT",
    },
    Email: {
      name: "Email",
      icon: IconMail,
      tooltip: "Send me an email",
      href: "mailto:jasonpavlop1@gmail.com",
    },
    Resume: {
      name: "Resume",
      icon: IconFileCv,
      tooltip: "Download my resume",
      href: "/media/Iasonas Pavlopoulos CV.pdf",
    },
  },

  about: (
    <span>
      A <b className="text-primary/90">{age} year old</b> full-stack developer
      and Computer Engineering graduate from Greece. I build user-focused web
      applications with React, TypeScript, Java and Spring Boot, and I'm
      currently working on Telekom projects at Accenture, backed by{" "}
      <b className="text-primary/90">{experience} years</b> of coding
      experience.
    </span>
  ),

  skills: {
    Frontend: [
      {
        name: "React",
        icon: "https://img.icons8.com/color/2x/react-native.png",
      },
      {
        name: "Next.js",
        icon: "https://img.icons8.com/?size=100&id=MWiBjkuHeMVq&format=png&color=000000",
      },
      {
        name: "TypeScript",
        icon: "https://img.icons8.com/fluent/2x/typescript.png",
      },
      {
        name: "Tailwind CSS",
        icon: "https://img.icons8.com/color/2x/tailwindcss.png",
      },
      {
        name: "HTML 5",
        icon: "https://img.icons8.com/color/2x/html-5.png",
      },
      {
        name: "CSS",
        icon: "https://img.icons8.com/color/2x/css3.png",
      },
      {
        name: "Javascript",
        icon: "https://img.icons8.com/color/2x/javascript.png",
      },
    ],

    Backend: [
      {
        name: "Node.js",
        icon: "https://img.icons8.com/color/2x/nodejs.png",
      },
      {
        name: "Express",
        icon: "https://img.icons8.com/?size=100&id=2ZOaTclOqD4q&format=png&color=000000",
      },
      {
        name: "Rest API",
        icon: "https://img.icons8.com/?size=100&id=50196&format=png&color=000000",
      },
      {
        name: "Java",
        icon: "https://img.icons8.com/color/2x/java-coffee-cup-logo.png",
      },
      {
        name: "Spring Boot",
        icon: "https://img.icons8.com/color/2x/spring-logo.png",
      },
      {
        name: "PHP",
        icon: "https://img.icons8.com/color/2x/php.png",
      },
      {
        name: "PostgreSQL",
        icon: "https://img.icons8.com/?size=100&id=38561&format=png&color=000000",
      },
      {
        name: "MySQL",
        icon: "https://img.icons8.com/color/2x/mysql.png",
      },
      {
        name: "MongoDB",
        icon: "https://img.icons8.com/color/2x/mongo-db.png",
      },
      {
        name: "Oracle DB",
        icon: "https://img.icons8.com/color/2x/oracle-logo.png",
      },
    ],

    "UI/UX": [
      {
        name: "Figma",
        icon: "https://img.icons8.com/color/2x/figma.png",
      },
      {
        name: "Adobe Photoshop",
        icon: "https://img.icons8.com/color/2x/adobe-photoshop.png",
      },
      {
        name: "Adobe Premiere Pro",
        icon: "https://img.icons8.com/color/2x/adobe-premiere-pro.png",
      },
      {
        name: "Adobe InDesign",
        icon: "https://img.icons8.com/color/2x/adobe-indesign.png",
      },
    ],

    Environment: [
      {
        name: "Git & GitHub",
        icon: "https://img.icons8.com/color/2x/git.png",
      },
      {
        name: "Docker",
        icon: "https://img.icons8.com/color/2x/docker.png",
      },
      {
        name: "Kubernetes",
        icon: "https://img.icons8.com/color/2x/kubernetes.png",
      },
      {
        name: "Jenkins",
        icon: "https://img.icons8.com/color/2x/jenkins.png",
      },
      {
        name: "Linux",
        icon: "https://img.icons8.com/color/2x/linux.png",
      },
    ],
  },
  experience: {
    Career: [
      {
        institution: "Accenture",
        location: "Athens, Greece",
        icon: "media/accenture.png",
        role: "Custom Software Engineering Analyst",
        timeframe: "Nov. 2026 - Present",
        description: "",
      },
      {
        institution: "Accenture",
        location: "Athens, Greece",
        icon: "media/accenture.png",
        role: "Custom Software Engineering Associate",
        timeframe: "Nov. 2025 - Nov. 2026",
        description:
          "Contributed to Telekom software projects across the full lifecycle, including the COSMOTE Telekom to Telekom brand transition in Greece. Built frontend features with React and TypeScript, backend services with Java and Spring Boot, and maintained telekom.gr using JSP.",
      },
    ],
    Education: [
      {
        institution: "University of Patras",
        icon: "media/ceid.png",
        degree: "MSc in Computer Engineering",
        location: "Patra, Greece",
        timeframe: "Sept. 2024 - Sept. 2025",
        grade: "10/10",
      },
      {
        institution: "University of Patras",
        icon: "media/ceid.png",
        degree: "BSc in Computer Engineering",
        location: "Patra, Greece",
        timeframe: "Sept. 2020 - July 2024",
        grade: "7.84/10",
      },
    ],
  },
};
