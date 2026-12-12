/** Public portfolio content. Rendered locally without the admin database. */
export const profile = {
  shortName: "Sai Amartya",
  location: "Kitchener, Ontario",
  email: "saiamartya19@gmail.com",
  linkedin: "https://www.linkedin.com/in/sai-amartya-balamurugan-lakshmipraba-537831371/",
  github: "https://github.com/SaiAmartya",
  portrait: "/fbla/fbla-portrait-glass-trophy.jpg",
  aside: "https://aside.com/",
  context: "https://docs.aside.com/help/context-awareness",
  tidal: "https://tidaltasks.app/",
  agency: "https://high-agency.io/",
  fbla: "https://fblaresults.org/national/2026/organizational-leadership",
};

export const photos = [
  {
    src: "/fbla/fbla-glass-flight-home.jpg",
    alt: "The glass trophy for fourth place in Organizational Leadership against a plane window above the clouds.",
    caption: "Flying home with fourth place",
  },
  {
    src: "/fbla/fbla-glass-award-stage.jpg",
    alt: "Sai accepting the award at the 2026 FBLA National Leadership Conference.",
    caption: "On stage in San Antonio",
  },
  {
    src: "/fbla/fbla-nlc-venue-floor.jpg",
    alt: "Sai with the award on the floor of the conference arena.",
    caption: "On the arena floor",
  },
];

export type Entry = {
  id: string;
  when: string;
  title: string;
  detail: string;
  description: string;
  href?: string;
  link?: string;
};

export const timeline: Entry[] = [
  {
    id: "wandduel", when: "Sep 2026", title: "Hack the North", detail: "Wandduel",
    description: "At Hack the North we turned the conference badge into a game controller. In Wandduel you cast a spell with a gesture and your voice. A phone works as a wand, too.",
    href: "https://github.com/SaiAmartya/wandduel", link: "See how it works",
  },
  {
    id: "aside-intern", when: "Aug 2026", title: "Aside (YC F25)", detail: "Engineering intern",
    description: "I started as a software engineering intern, then continued part-time. I build Context Awareness for the Aside browser.",
    href: profile.aside, link: "Visit Aside",
  },
  {
    id: "fbla-nlc", when: "Jul 2026", title: "FBLA nationals", detail: "4th in Organizational Leadership",
    description: "I represented Canada at the 2026 Future Business Leaders of America National Leadership Conference in San Antonio, Texas.",
    href: profile.fbla, link: "Competition results",
  },
  {
    id: "codec", when: "May 2026", title: "STEAM ICAC", detail: "2nd in Computer Sciences",
    description: "A stationary camera records the same background over and over. For our team’s entry, I worked on a codec that learns that background and spends more bits on what moves. We demonstrated it on a Raspberry Pi 5.",
    href: "https://github.com/SaiAmartya/saliency-surveillance-codec", link: "Code and benchmarks",
  },
  {
    id: "mechmania", when: "May 2026", title: "MechMania", detail: "1st at Waterloo",
    description: "For my first robotics competition I wrote the control software and helped wire the robot. Our team won the regional competition at the University of Waterloo.",
    href: "https://github.com/SaiAmartya/mechmania", link: "Robot firmware",
  },
  {
    id: "agency-timeline", when: "2026", title: "High Agency", detail: "Co-founder · Technology and outreach",
    description: "I helped start a free mentorship program for teenagers, built the initial platform and helped recruit our first cohort.",
    href: "#ventures", link: "Read about the ventures",
  },
  {
    id: "tidal-timeline", when: "2025 – 26", title: "TidalTasks AI", detail: "Co-founder and CTO",
    description: "Our student team launched on web and Android and secured grant funding through the Canadian Youth Club Summit in 2025.",
    href: profile.tidal, link: "Explore TidalTasks",
  },
  {
    id: "stores", when: "2024 – 25", title: "Shopify stores", detail: "Founder",
    description: "I started in grade nine with $50 and ran the stores from product sourcing and order fulfilment to filming the videos that brought people in.",
    href: "#work", link: "Read the e-commerce story",
  },
  {
    id: "coaching", when: "2023 – 26", title: "Start2Finish", detail: "Literacy and fitness coach",
    description: "For three school years, I ran weekly reading and physical fitness sessions for kids in grades one to three. I also volunteered with LAUNCH Waterloo, helping kids build their first electronics and programming projects.",
  },
];
