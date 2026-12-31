import { BADGES } from "../site.mjs";

export const uamp = {
  slug: "uamp",
  category: "design",
  href: "/projects/uamp/",
  title: "Universal Android Music Player",
  description: "Sample music app for Android media developers by Google.",
  badges: [BADGES.android],
  cardImage: "uamp-708x708",
  cardImageAlt: "Universal Android Music Player",
  heroImage: "uamp-main-2746x1342",
  heroImageAlt: "Universal Android Music Player",
  tryApp: null,
  hasYoutube: false,
  hasLightbox: true,

  about: {
    duration: "2017 Nov - Dec (2 months)",
    platforms: [
      {
        label: "Android",
        href: "https://github.com/android/uamp",
      },
    ],
    screens: "13",
    role: "Product Designer, contract work while at R3BL",
    contribution:
      "I was the only designer for the project and directly responsible for all of the designs. I redesigned the previous Universal Android Music Player (UAMP) and added new features like thumbs up/down, ability to browse by album, and view album.",
  },

  sections: [
    {
      type: "text",
      title: "About Universal Android Music Player (UAMP)",
      paragraphs: [
        "I worked with members of Google’s Android Developer Relations team to design a canonical sample media app, which is intended to serve as a starter project for developers wanting to create media experiences on Android.",
        "Developers can use different components from the sample app and customize them for their specific needs if needed.",
      ],
    },
    {
      type: "media",
      title: "End result",
      media: "uamp-prototype",
      alt: "UAMP high fidelity prototype",
      mobile: true,
      groupId: "uamp-end-result",
    },
    {
      type: "bullets",
      title: "Features",
      items: [
        { lead: "Browse music: ", text: "by genre, by artist, by album, my favorites." },
        {
          lead: "Full page music player ",
          text: "with features to thumb up the song (adds the song to favorites), thumb down the song, scrubber, pause/play the song, go forward/backward for 10 seconds, swipe from right to left to play the next song, swipe from left to right to play the previous song.",
        },
        {
          lead: "Bottom music player ",
          text: "with features to pause/play the song, view song name, artist name, and song image, swipe up on the music player to view the full music player.",
        },
      ],
    },
    {
      type: "text",
      title: "User stories",
      paragraphs: [
        "UAMP only has one type of user: Android Media Developer. They are tasked with building an Android media app for work. They can build this app from scratch, but it would take a long time. They are looking for open source code components to reduce the development time of their music app.",
      ],
    },
    {
      type: "text",
      title: "Requirements",
      paragraphs: [
        "The sample app had to include all the common features that a standard music app would have such as playlist management, media controls (play, pause etc), scrubber etc.",
        "The goal of the visual design was to build an elegant, easy to follow and visually appealing app using Google’s Material Design guidelines.",
      ],
    },
    {
      type: "media",
      title: "Old app design",
      media: "uamp-old-design",
      alt: "Old app design",
      groupId: "uamp-old-design",
    },
    {
      type: "media",
      title: "Wireframes",
      paragraphs: [
        "The team used 3” x 5” sticky notes to create multiple versions of screen layouts and then chose the most suitable options to create user flows. Sticky notes are great because they are small and it’s fast to generate many iterations. Also, they stick on the wall for everyone to see, which is great for fast iterative collaboration.",
      ],
      media: "uamp-wireframe-2x",
      alt: "UAMP wireframes",
      groupId: "uamp-wireframes",
    },
    {
      type: "media",
      title: "Interaction design",
      paragraphs: [
        "I created this interaction flow to allow the engineering team to determine what it would take for them to build it. It includes notes about interactions of how components of the app behave when interacted with.",
      ],
      media: "uamp-interaction-design",
      alt: "UAMP interaction design",
      groupId: "uamp-interaction",
    },
    {
      type: "side-by-side",
      title: "Low fidelity prototype",
      paragraph:
        "A low fidelity prototype was created in order to test that the user flow felt right and made sense. It was delivered to the engineers with the interaction flow diagram.",
      media: "uamp-low-fidelity-prototype",
      alt: "UAMP low fidelity prototype",
    },
    {
      type: "side-by-side",
      title: "Typography & color theme",
      paragraph: [
        "The goal for the visual design was to use Google’s Material Design guidelines but change them enough to give UAMP its own unique outstanding look and feel. We wanted to communicate that even though it’s a sample app, it doesn’t have to be just the common orange and white combination that media sample apps often use.",
      ],
      media: "uamp-typography-2x",
      alt: "Typography & color theme",
    },
    {
      type: "gallery",
      title: "High fidelity mockups",
      paragraph:
        "The high fidelity mockup was delivered to the engineering team, so they could start implementation.",
      variant: "mobile",
      groupId: "uamp-mobile-gallery",
      images: [
        { slug: "uamp-browse-music", alt: "Browse music" },
        { slug: "uamp-my-favourites", alt: "My favourites" },
        { slug: "uamp-full-screen-player", alt: "Full screen music player" },
        { slug: "uamp-by-artist", alt: "Browse music by artist" },
        { slug: "uamp-by-album", alt: "Browse music by album" },
        { slug: "uamp-album-open", alt: "Album page" },
        { slug: "uamp-empty-state", alt: "Empty state" },
      ],
    },
    {
      type: "side-by-side",
      title: "High fidelity prototype",
      paragraph:
        "High fidelity prototype was created in InVision and delivered with the mockups to the engineers. This was to facilitate the communication of most of the interactions to the engineering team.",
      media: "uamp-prototype",
      alt: "UAMP high fidelity prototype",
    },
  ],
};
