import { BADGES } from "../site.mjs";

export const spreadsheetPrototype = {
  slug: "spreadsheet-prototype",
  category: "coding",
  href: "/projects/spreadsheet-prototype/",
  title: "Spreadsheet Prototype App",
  description:
    "Responsive Spreadsheet Prototype App that allows users to edit cell data, drag and drop cells, and add and delete new rows and columns.",
  badges: [BADGES.react, BADGES.ts],
  cardImage: "spreadsheet-app-882x708",
  cardImageAlt: "Spreadsheet Prototype App",
  moreImage: "spreadsheet-app-more-projects-1376x708",
  heroImage: "spreadsheet-app-main-2746x1342",
  heroImageAlt: "Spreadsheet Prototype App",
  tryApp: {
    label: "Try Spreadsheet Prototype App",
    href: "https://nadiaidris.github.io/ts-spreadsheet/",
  },
  hasYoutube: true,
  hasLightbox: false,

  about: {
    duration: "2023 May - Nov (6 months)",
    platforms: [{ label: "Web", href: "https://nadiaidris.github.io/ts-spreadsheet/" }],
    repos: [
      {
        label: "Clone the repo",
        href: "https://github.com/NadiaIdris/ts-spreadsheet",
      },
    ],
    role: "Software engineer and product designer",
    contribution:
      "Spreadsheet Prototype App is my project and I designed and built everything from scratch",
  },

  sections: [
    {
      type: "youtube",
      title: "Video",
      videoId: "z7toayKRV44",
      label: "Spreadsheet Prototype App demo video",
    },
    {
      type: "bullets",
      title: "Features",
      items: [
        "Edit cell data",
        "Copy, paste, cut cell data using mouse",
        "Copy, paste, cut cell data using keyboard shortcuts",
        "Add one or multiple rows and columns",
        "Drag and drop cells",
        "Rename spreadsheet",
        "Responsive design",
      ],
    },
    {
      type: "bullets",
      title: "Client-side technologies used",
      items: [
        { lead: "Library: ", text: "React (CRA)" },
        { lead: "Language: ", text: "TypeScript (ES6)" },
        {
          lead: "Web APIs: ",
          text: "Clipboard API, Drag and Drop API, Web Storage API (localStorage)",
        },
        {
          lead: "Styling and layouts: ",
          text: "styled-components (CSS in JS), CSS",
        },
        {
          lead: "Storing user data in the browser: ",
          text: "localStorage",
        },
        {
          lead: "Responsive UI: ",
          text: "The whole app is responsive using CSS Grid, Flexbox, and media queries",
        },
      ],
    },
    {
      type: "bullets",
      title: "Other technologies used",
      items: [
        { lead: "Version control: ", text: "Git" },
        { lead: "Remote code storage: ", text: "GitHub" },
        { lead: "Project management: ", text: "GitHub issues" },
        { lead: "Product design tool: ", text: "Figma" },
      ],
    },
  ],
};
