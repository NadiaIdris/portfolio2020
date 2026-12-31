import { BADGES } from "../site.mjs";

export const plannerApp = {
  slug: "planner-app",
  category: "coding",
  href: "/projects/planner-app/",
  title: "Planner App",
  description: "Responsive web application to plan, organize, and track tasks.",
  badges: [BADGES.js, BADGES.html, BADGES.css],
  cardImage: "planner-app-882x708",
  cardImageAlt: "Planner app",
  moreImage: "planner-app-more-projects-1376x708",
  heroImage: "planner-main-2746x1342",
  heroImageAlt: "Planner app",
  tryApp: {
    label: "Try Planner App",
    href: "https://NadiaIdris.github.io/planner-web-app/",
  },
  hasYoutube: false,
  hasLightbox: true,

  about: {
    duration: "2019 Mar - Jul (4 months)",
    platforms: [{ label: "Web", href: "https://NadiaIdris.github.io/planner-web-app/" }],
    repos: [
      {
        label: "Clone the repo",
        href: "https://github.com/NadiaIdris/planner-web-app",
      },
    ],
    role: "Product designer, front-end JavaScript developer",
    contribution: "Planner app is my project and I created everything from scratch",
  },

  sections: [
    {
      type: "multi-media",
      title: "End result",
      items: [
        {
          paragraph: "Add tasks and sort them by priority or deadline.",
          media: "planner-app-add-and-sort-tasks",
          alt: "Planner app adding and sorting demo",
        },
        {
          paragraph: "Mark task done and multiple ways to delete a task.",
          media: "planner-app-task-done",
          alt: "Planner app marking task done demo",
        },
        {
          paragraph:
            "Planner app is responsive and has multiple breakpoints to make the design adapt to the viewport size.",
          media: "planner-app-responsive-design",
          alt: "Planner app responsive design demo",
        },
      ],
    },
    {
      type: "bullets",
      title: "Features",
      items: [
        { lead: "View today’s date ", text: "and current time" },
        {
          lead: "Add a task ",
          text: '(by using the keyboard shortcut Enter or a "+ Add task" button)',
        },
        {
          lead: "Task highlighting: ",
          text: "When a task is added, its background will be highlighted light gray. This helps to identify the added task from the rest of the tasks if more than one task is present.",
        },
        {
          lead: "Mark task is done: ",
          text: "If the user hovers over an empty checkbox, a checked icon will appear. This is to visually indicate that the task will be marked done if the checkbox is clicked.",
        },
        { lead: "Edit task ", text: "text by clicking on the task text" },
        { lead: "Add a priority ", text: "to a task (P0, P1, or P2)" },
        { lead: "Add a deadline ", text: "to a task" },
        { lead: "Sort tasks ", text: "by priority or deadline" },
        {
          lead: "Delete a task: ",
          text: "Click on the trash bin icon or remove all text inside of the task and click out of the textarea.",
        },
        {
          lead: "Mark task is undone: ",
          text: "If the user hovers over the checked checkbox, an arrow pointing left icon will appear. This is to visually indicate that the task will be marked undone and moved back to the left side of the screen if the checked checkbox is clicked.",
        },
        {
          lead: "Delete a task done: ",
          text: "Remove a task text and click out of the text area.",
        },
      ],
    },
    {
      type: "bullets",
      title: "Technologies",
      items: [
        {
          lead: "Vanilla JS (no frameworks): ",
          text: "JS event delegation, JS events (keyboard events, mouse events, form events, resource events).",
        },
        {
          lead: "ES6: ",
          text: "template literals, arrow functions, classes, modules, spread syntax, multiline strings, let and const.",
        },
        {
          lead: "CSS: ",
          text: "CSS grid and CSS Flexbox for page layouts, CSS variables, CSS and JS media queries for responsive design.",
        },
        { lead: "Tools: ", text: "Webpack, ESLint" },
        {
          html: '<strong><a href="https://github.com/jackmoore/autosize" target="_blank" rel="noopener noreferrer" class="platform-link">Autosize</a></strong>, stand-alone script to automatically adjust textarea to fit the text',
        },
      ],
    },
  ],
};
