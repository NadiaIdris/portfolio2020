import { BADGES } from "../site.mjs";

export const abbeyRoadStudios = {
  slug: "abbey-road-studios",
  category: "design",
  href: "/projects/abbey-road-studios/",
  title: "Abbey Road Studios",
  description: "Web app design for the most famous recording studio in the world.",
  badges: [BADGES.web],
  cardImage: "abbey-road-studios-708x708",
  cardImageAlt: "Abbey Road Studios image",
  heroImage: "abbey-road-main-2746x1342",
  heroImageAlt: "Abbey Road Studios",
  tryApp: null,
  hasYoutube: false,
  hasLightbox: true,

  about: {
    duration: "2015 Jan - Aug (8 months)",
    platforms: [{ label: "Web", href: "https://www.abbeyroad.com/" }],
    screens: "101",
    role: "UX/UI designer, contract work while at Inmusik",
    contribution:
      "I was the only designer in this project and was directly responsible for delivering all the designs. I redesigned the main Abbey Road Studios website with existing content. I collaborated on creating requirements for new online services like online mixing and online mastering and designed all the high fidelity screens for them.",
  },

  sections: [
    {
      type: "text",
      title: "About Abbey Road Studios",
      paragraphs: [
        "Abbey Road Studios is the most famous recording studio in the world. Popular bands and artists like The Beatles, Adele, Stevie Wonder and many more have recorded in this studio.",
        "I was the lead designer in this project creating every design for the public site. The goal of this large project was to redesign the old Abbey Road Studios website and create an easy to navigate single home for all Abbey Road brands (studios, institute, RED, store, crossing cam).",
        "Project work also included making it easier to purchase and manage services like online mixing, mastering and create a checkout process for the Abbey Road digital store. The project extended to also designing Abbey Road Studios emails (promotional, welcome and purchase confirmation emails) and also designing an online song competition to promote Abbey Road Studios online mixing and mastering services.",
      ],
    },
    {
      type: "gallery",
      title: "End result",
      variant: "web",
      groupId: "abbey-road-web-gallery",
      images: [
        { slug: "abbey-road-online-mastering", alt: "Online mastering page" },
        { slug: "abbey-road-my-cart-confirm", alt: "Confirm order page" },
        { slug: "abbey-road-studio-one", alt: "Studio one page" },
        { slug: "abbey-road-audio-products", alt: "Audio products page" },
        { slug: "abbey-road-engineer-page", alt: "Engineer page" },
        { slug: "abbey-road-event-hire", alt: "Event hire page" },
        { slug: "abbey-road-crossing-cam", alt: "Crossing cam page" },
        { slug: "abbey-road-thank-you", alt: "Thank you page" },
      ],
    },
    {
      type: "bullets",
      title: "Features",
      items: [
        {
          lead: "Online services: ",
          text: "Online services were a new section for the Abbey Road website. I gathered requirements from the Abbey Road team and created user flows, high fidelity screens, and a prototype for online mixing and mastering services.",
        },
        {
          lead: "Online mixing and online mastering: ",
          text: "Create an account, upload music, choose your engineer, add extra services, and pay.",
        },
        {
          lead: "Audio products: ",
          text: "Buy Abbey Road Studios plugins and sampled instruments from other retailers.",
        },
        {
          lead: "Record and mix in Abbey Road Studios: ",
          text: "Browse each of the Abbey Road 6 studio’s tech and equipment, interactive floor plan, videos recorded in each studio, and request to record in the studios.",
        },
        {
          lead: "Master in Abbey Road Studios: ",
          text: "Browse AR Studios 6 mastering suites, tech and equipment, and request to record in the mastering suites.",
        },
        {
          lead: "Transfer & Archive: ",
          text: "Transfer, preserve, and restore the music catalog from both analog and digital formats.",
        },
        { lead: "Event hire: ", text: "Hire Abbey Road Studios spaces for events." },
        {
          lead: "Crossing cam: ",
          text: "Find your crossing cam shot after visiting AR Studios.",
        },
        {
          lead: "Online Store: ",
          text: "Buy Abbey Road Studios merch directly from Abbey Road Studios",
        },
        { lead: "RED: ", text: "Abbey Road music startup incubator." },
        {
          lead: "My account: ",
          text: "Keep up to date with purchased online mixing and mastering services. Receive messages from sound engineers about your projects.",
        },
        { lead: "News: ", text: "Read AR Studios news." },
        {
          lead: "Marketing related designs: ",
          text: "Win Online EP Master Competition user flow. Email designs for merchandise sales, online mixing and mastering sales, and Abbey Road RED newsletter. Ads designs for Abbey Road Studios website",
        },
      ],
    },
    {
      type: "media",
      title: "Personas",
      paragraphs: [
        "With the Abbey Road Studios team, I started to identify content from the old website they wanted to keep and the ones they wanted to remove.",
        "In order to understand what to keep and what to disregard, we created 3 personas who represent existing or future Abbey Road customers. We created a user journey for each one of them to make sure their path was thought through and clear.",
      ],
      media: "abbey-road-personas-2x",
      alt: "Personas",
      groupId: "abbey-road-personas",
    },
    {
      type: "requirements-2col",
      title: "Requirements",
      colOne: [
        "Blend information and internal ads into the experience of customers browsing the website",
        "Tell the story of each individual studio (Studio One, Studio Two etc)",
        "Create a better user experience for emerging and hobbyist musicians to purchase online products and services",
        "Create a new RED incubator program section for music technology start-ups and researchers.",
      ],
      colTwo: [
        "300k people visit the famous crosswalk outside of the studio where The Beatles album “Abbey Road” cover was shot. Notify and guide people to visit the new souvenir store from the website’s crossing cam page. Integrate crossing cam’s old technology into the new designs.",
      ],
    },
    {
      type: "media",
      title: "Old website",
      paragraphs: [
        "Old site’s design had become outdated with the yellow color, old logo, and content layout.",
      ],
      media: "abbey-road-old-site-2x",
      alt: "Old website",
      groupId: "abbey-road-old-website",
    },
    {
      type: "media",
      title: "Sitemap",
      paragraphs: [
        "Based on the user journeys of each persona I led the creation and organization of the sitemap with all the pages that needed to be designed and information that needed to be showcased.",
        "This sitemap was created by collaborating with the CEO and the head of marketing of Abbey Road Studios and was kept up to date while working on the project.",
      ],
      media: "abbey-road-sitemap-2x",
      alt: "Sitemap",
      groupId: "abbey-road-sitemap",
    },
    {
      type: "media",
      title: "Typography & color theme",
      paragraphs: [
        "Abbey Road had just hired a design agency to redesign their logo. I used their style guide and created my own elements inspired to design the website, ads and custom emails.",
      ],
      media: "abbey-road-typography-2x",
      alt: "Typography & color theme",
      groupId: "abbey-road-typography",
    },
    {
      type: "media",
      title: "Interaction design",
      paragraphs: [
        "I created the following high fidelity user flows to communicate the new web design to the outsourced development agency.",
      ],
      media: "abbey-road-interaction-design",
      alt: "Abbey Road Studios Interaction design",
      groupId: "abbey-road-interaction",
    },
  ],
};
