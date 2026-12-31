export const BADGES = {
  ios: { id: "badge-ios", label: "iOS" },
  android: { id: "badge-android", label: "Android" },
  web: { id: "badge-web", label: "Web" },
  react: { id: "badge-react", label: "React" },
  ts: { id: "badge-ts", label: "TypeScript" },
  node: { id: "badge-node", label: "Node.js" },
  js: { id: "badge-js", label: "JavaScript" },
  html: { id: "badge-html", label: "HTML" },
  css: { id: "badge-css", label: "CSS" },
};

export const SITE = {
  name: "Nadia Idris",
  description: "Nadia Idris code and design portfolio.",
  repoUrl: "https://github.com/NadiaIdris/portfolio2020",
  githubProfileUrl: "https://github.com/NadiaIdris",
  linkedinUrl: "https://www.linkedin.com/in/nadiaidris1/",
  mediumUrl: "https://medium.com/@NadiaIdris",
  dribbbleUrl: "https://dribbble.com/NadiaIdris",
  developerLifeUrl: "https://developerlife.com/category/UXE/",

  socials: [
    { href: "https://github.com/NadiaIdris", label: "GitHub", iconId: "icon-github" },
    { href: "https://medium.com/@NadiaIdris", label: "Medium", iconId: "icon-medium" },
    { href: "https://dribbble.com/NadiaIdris", label: "Dribbble", iconId: "icon-dribbble" },
    { href: "https://www.linkedin.com/in/nadiaidris1/", label: "LinkedIn", iconId: "icon-linkedin" },
  ],

  codeNav: [
    {
      label: "Students App",
      href: "/projects/students-app/",
      badges: [BADGES.react, BADGES.ts, BADGES.node],
    },
    {
      label: "Spreadsheet Prototype App",
      href: "/projects/spreadsheet-prototype/",
      badges: [BADGES.react, BADGES.ts],
    },
    {
      label: "Planner App",
      href: "/projects/planner-app/",
      badges: [BADGES.js, BADGES.html, BADGES.css],
    },
    {
      label: "Weather App",
      href: "/projects/weather-app/",
      badges: [BADGES.js, BADGES.html, BADGES.css],
    },
  ],

  designNav: [
    {
      label: "TruckX",
      href: "/projects/truckx/",
      badges: [BADGES.ios, BADGES.android],
    },
    {
      label: "Abbey Road Studios",
      href: "/projects/abbey-road-studios/",
      badges: [BADGES.web],
    },
    {
      label: "Universal Android Music Player",
      href: "/projects/uamp/",
      badges: [BADGES.android],
    },
    {
      label: "Inmusik",
      href: "/projects/inmusik/",
      badges: [BADGES.web, BADGES.ios],
    },
    {
      label: "WholeWorldBand",
      href: "/projects/wholeworldband/",
      badges: [BADGES.web],
    },
  ],
};
