import { ProcessStep } from "@/types";

export const processSteps: ProcessStep[] = [
  {
    number: "01.",
    title: "Hello",
    description:
      "A proper conversation, not a long form. Tell us where the business is and where you want it to go.",
    tag: "WEEK 1",
    badge: {
      variant: "accent",
      text: "Hi!",
    },
  },
  {
    number: "02.",
    title: "Shape",
    description:
      "We turn that into a plan: positioning, look and feel, site map, content and channels. You sign off before anything gets made.",
    tag: "PLAN & QUOTE",
    badge: {
      variant: "dark",
      text: "Map",
    },
  },
  {
    number: "03.",
    title: "Design & build",
    description:
      "We make the work. Websites, brand systems, content and campaigns. You see it every Friday, no big reveal drama.",
    tag: "WEEKS 2–5",
    badge: {
      variant: "accent",
      text: "Build",
    },
  },
  {
    number: "04.",
    title: "Launch & grow",
    description:
      "We launch it, hand over all the files and logins, train your team, and stick around to help it grow.",
    tag: "HANDED OVER",
    badge: {
      variant: "dark",
      text: "Go!",
    },
  },
];
