import { BADGES } from "../site.mjs";

export const wholeworldband = {
  slug: "wholeworldband",
  category: "design",
  href: "/projects/wholeworldband/",
  title: "WholeWorldBand",
  description: "Online recording studio for the whole world.",
  badges: [BADGES.web],
  cardImage: "wwb-708x708",
  cardImageAlt: "WholeWorldBand",
  heroImage: "wwb-main-2746x1342",
  heroImageAlt: "WholeWorldBand",
  tryApp: null,
  hasYoutube: false,
  hasLightbox: true,

  about: {
    duration: "2014 May - Aug (4 months)",
    platforms: [{ label: "Web" }],
    screens: "181",
    role: "Lead UX/UI designer, contract work while at Inmusik",
    contribution:
      "I was the only designer for the project and directly responsible for all of the designs you see.",
  },

  sections: [
    {
      type: "text",
      title: "About WholeWorldBand",
      paragraphs: [
        "An iPhone/iPad and web application which allows anyone to easily make music and videos with or without their favorite artists and friends that can be shared and enjoyed worldwide. WholeWorldBand acts as a virtual recording studio: users pick a recording session and contribute a vocal, instrumental, visual, or anything they feel like adding using just the camera and microphone in their iOS device. They can share their creation via social media through Facebook, Twitter, YouTube, and Soundcloud. In 2016 WWB rebranded to Youdio.",
        "WWB won the Eircom Spiders Award in November 2014 and Best App at the Digital Media Awards in 2015.",
      ],
    },
    {
      type: "bullets",
      title: "Features",
      items: [
        {
          lead: "Browse video feed ",
          text: "for other people’s Seed sessions, contributions, mosaic, and video mixes.",
        },
        { lead: "Create ", text: "and share your own mosaic and video mixes." },
        {
          lead: "View musician profiles ",
          text: "to see their activity, videos, followers, who they are following, etc.",
        },
        {
          lead: "Receive Notifications ",
          text: "on activities on the platform like if someone liked your mosaic mix if someone shared your mosaic mix etc.",
        },
        { lead: "Send messages ", text: "to other musicians on WholeWorldBand." },
      ],
    },
    {
      type: "text",
      title: "User stories",
      paragraphs: [
        "WholeWorldBand’s customers can be segmented into four main categories: established A-List artists, music fans, aspiring musicians, and brands.",
      ],
    },
    {
      type: "gallery",
      title: "High fidelity mockups",
      paragraph:
        "The visual design goal for the web application was to give the app a new look that modernized the old iOS application design.",
      variant: "web",
      groupId: "wwb-web-gallery",
      images: [
        { slug: "wwb-home-page", alt: "Homepage" },
        { slug: "wwb-video-feed", alt: "Video feed" },
        { slug: "wwb-feed", alt: "Feed" },
        { slug: "wwb-videos", alt: "Musician video page" },
        { slug: "wwb-search", alt: "Search feature" },
        { slug: "wwb-notifications", alt: "Notifications feature" },
        { slug: "wwb-create-your-mosaic-mix", alt: "Create a mosaic mix" },
        { slug: "wwb-create-your-mosaic-mix-videos", alt: "Create a mosaic mix videos" },
        { slug: "wwb-create-your-mosaic-mix-sound", alt: "Create a mosaic mix sound editing" },
        { slug: "wwb-create-my-video-1", alt: "Create a video" },
        { slug: "wwb-create-my-video-2", alt: "Create a video" },
        { slug: "wwb-create-my-video-3", alt: "Add video effects to your video" },
      ],
    },
  ],
};
