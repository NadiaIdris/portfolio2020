import { BADGES } from "../site.mjs";

export const truckx = {
  slug: "truckx",
  category: "design",
  href: "/projects/truckx/",
  title: "TruckX",
  description: "Electronic logbook and trip planning app for truck drivers.",
  badges: [BADGES.ios, BADGES.android],
  cardImage: "truckx-708x708",
  cardImageAlt: "TruckX image",
  heroImage: "truck-main-2746x1342",
  heroImageAlt: "TruckX",
  tryApp: null,
  hasYoutube: false,
  hasLightbox: true,

  about: {
    duration: "2016 Dec - 2017 Feb (3 months)",
    platforms: [
      {
        label: "Android",
        href: "https://play.google.com/store/apps/details?id=com.truckx.app&hl=en_US&gl=US",
      },
      {
        label: "iOS",
        href: "https://apps.apple.com/us/app/truckx-electronic-logbook/id1216209774",
      },
    ],
    screens: "22",
    role: "Product Designer, while at R3BL",
    contribution:
      "I was the only designer in this project, individually responsible for all of the designs",
  },

  sections: [
    {
      type: "text",
      title: "About TruckX",
      paragraphs: [
        "For this project, I worked directly with the CEO of a startup, to design a digital replacement for paper-based truck driver log books. My goal was to give the early stage startup the main user flows, along with the main body of design so they could start building a prototype.",
      ],
    },
    {
      type: "media",
      title: "End result",
      media: "truckx-high-fidelity-small",
      alt: "TruckX high fidelity prototype",
      mobile: true,
      groupId: "truckx-end-result",
    },
    {
      type: "bullets",
      title: "Features",
      items: [
        {
          lead: "Trips: ",
          text: "Add a trip, add a stop, manage a trip, view freight info, etc.",
        },
        {
          lead: "Timelogs: ",
          text: "View and set current timelog state, edit timelog form, and sign off the timelog at the end of each day of the trip.",
        },
      ],
    },
    {
      type: "text",
      title: "User stories",
      paragraphs: [
        "Today, truck drivers use logbooks to record their service hours and data about their truck. Every time they start a new delivery they have to fill out basic information about their truck and relevant dates using this log book.",
        "The users of this app are truck drivers who would want to use an app instead of their paper log books. They have smartphones and are used to using apps. They want to make their driving experience simpler and remove the risk of damaging or losing their paper log book. They also are aware of OBD-II devices that can be used to gather telemetry data from their trucks (distance traveled, fuel consumption, etc) that can be used to provide data to this app.",
      ],
    },
    {
      type: "requirements-2col",
      title: "Requirements",
      colOne: [
        "The design must be fully compliant with FMCSA and DOT regulations.",
        "It must be easy to use by truck drivers.",
        "It has to organize a large amount of data effectively on a small phone screen.",
        "Allow drivers to plan their trips and add stops in their favorable locations ahead of time.",
        "Allow drivers to add upcoming loads and see all the previous loads with relevant data they have completed.",
      ],
      colTwo: [
        {
          text: "It has to improve on the experience of using a physical logbook by putting together:",
          subItems: [
            "Data from an external OBD-II device connected to the truck which measures telemetry data (fuel consumption, distance traveled, time and duration of the truck’s movement).",
            "The smartphone’s GPS information (location and time) with the telemetry data.",
            "Google Maps API to search and add stops easily.",
          ],
        },
      ],
    },
    {
      type: "media",
      title: "Truck driver paper logbook sheet",
      media: "truckx-paper-logsheet-2x",
      alt: "Paper logbook sheet",
      groupId: "truckx-logbook",
    },
    {
      type: "media",
      title: "Information architecture",
      paragraphs: [
        "I created this IA with the CEO to demonstrate the main structure and content of the app. This document was considered the main source of truth about what was going to be designed and built. I kept this diagram up to date through the design process with new information that needed to be added to the design.",
      ],
      media: "truckx-ia-2x",
      alt: "TruckX information architecture",
      groupId: "truckx-ia",
    },
    {
      type: "media",
      title: "Wireframes",
      paragraphs: [
        "This paper wireframe user flow was created to give the developers an idea of what needs to be built, so they could have started planning the construction of the app ahead of time.",
      ],
      media: "truckx-wireframe-2x",
      alt: "TruckX wireframes",
      groupId: "truckx-wireframes",
    },
    {
      type: "media",
      title: "Interaction design",
      paragraphs: [
        "I created this interaction flow with more details than wireframes to allow the engineering team to determine what it would take for them to build it. It includes notes about interactions of how components of the app behave when interacted with.",
      ],
      media: "truckx-interaction-design",
      alt: "TruckX interaction design",
      groupId: "truckx-interaction",
    },
    {
      type: "side-by-side",
      title: "Low fidelity prototype",
      paragraph:
        "In order to test out the user flow before designing the high fidelity app, I created the low fidelity prototype to get user feedback.",
      media: "truckx-low-fidelity-prototype-small",
      alt: "TruckX low fidelity prototype",
    },
    {
      type: "gallery",
      title: "High fidelity mockups",
      paragraph:
        "My goals for the visual design were to keep app looking simple and easy to modify and extend the design.",
      variant: "mobile",
      groupId: "truckx-mobile-gallery",
      images: [
        { slug: "truckx-timelog", alt: "Timelogs" },
        { slug: "truckx-loads", alt: "Loads" },
        { slug: "truckx-loads-load", alt: "Load" },
        { slug: "truckx-load-freight", alt: "Freight info" },
        { slug: "truckx-load-sign", alt: "Sign a load" },
      ],
    },
    {
      type: "side-by-side",
      title: "High fidelity prototype",
      paragraph:
        "Using InVision I created a high fidelity prototype that was delivered to the engineering team with the mockups in order for them to build the app.",
      media: "truckx-high-fidelity-small",
      alt: "TruckX high fidelity prototype",
    },
  ],
};
