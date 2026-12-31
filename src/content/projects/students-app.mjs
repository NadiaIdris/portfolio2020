import { BADGES } from "../site.mjs";

export const studentsApp = {
  slug: "students-app",
  category: "coding",
  href: "/projects/students-app/",
  title: "Students App",
  description:
    "Full stack app to add, delete, and update students. Includes account creation, custom REST APIs, Node.js server, PostgreSQL, etc",
  badges: [BADGES.react, BADGES.ts, BADGES.node],
  cardImage: "students-app-882x708",
  cardImageAlt: "Students App",
  moreImage: "students-app-more-projects-1376x708",
  heroImage: "students-main-2746x1342",
  heroImageAlt: "Students App",
  hasYoutube: true,
  hasLightbox: false,

  about: {
    duration: "2024 Apr - Jul (3 months)",
    platforms: [{ label: "Web" }],
    repos: [
      {
        label: "Clone the frontend repo",
        href: "https://github.com/NadiaIdris/ts-student-list-app",
      },
      {
        label: "Clone the backend repo",
        href: "https://github.com/NadiaIdris/nodejs-postgresql-api",
      },
    ],
    role: "Full stack software engineer and product designer",
    contribution:
      "Students App is my project and I designed and built everything from scratch",
  },

  sections: [
    {
      type: "youtube",
      title: "Video",
      videoId: "tCMTtNJYRdc",
      label: "Students App demo video",
    },
    {
      type: "bullets",
      title: "Features",
      items: [
        {
          lead: "Registered users features: ",
          text: "Users can register, login, logout and delete their account",
        },
        {
          lead: "Students features: ",
          text: "Users can view all the students in the database, add, delete, and update student information",
        },
      ],
    },
    {
      type: "bullets",
      title: "Client-side technologies used",
      items: [
        {
          lead: "React:",
          subItems: [
            "Context API (for state management), hooks",
            { lead: "React Router ", text: "(for client-side routing)" },
          ],
        },
        { lead: "Language: ", text: "TypeScript (ES6)" },
        {
          lead: "Styling and layouts: ",
          text: "styled-components (CSS in JS), CSS",
        },
        {
          lead: "Custom reusable components: ",
          text: "Custom reusable components are written from scratch (Button, TextInput, Modal, Dropdown, etc)",
        },
        { lead: "Axios: ", text: "Axios (for making HTTP requests)" },
        {
          lead: "Testing: ",
          text: "Unit tests using Jest and React Testing Library",
        },
        {
          lead: "Responsive UI: ",
          text: "The whole app is responsive using CSS Grid, Flexbox, and media queries",
        },
        {
          lead: "Form validation: ",
          text: "Joi for client-side form validation",
        },
      ],
    },
    {
      type: "bullets",
      title: "Server-side technologies used",
      items: [
        { lead: "Runtime: ", text: "Node.js" },
        { lead: "Language: ", text: "JavaScript (ES6)" },
        { lead: "Server: ", text: "Express.js" },
        { lead: "Relational database: ", text: "PostgreSQL" },
        { lead: "Deployment: ", text: "AWS EC2, nginx" },
        {
          lead: "Authentication: ",
          text: "Authentication using JWT tokens. JWT tokens are stored in the browser's local storage. The token is sent in the header of each request to the server",
        },
        { lead: "Password hashing: ", text: "Bcrypt" },
        { lead: "Cross-origin requests: ", text: "CORS" },
        {
          lead: "Form validation: ",
          text: "Joi for server-side form validation",
        },
        { lead: "Testing: ", text: "Unit tests using Jest" },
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
    {
      type: "bullets",
      title: "API design",
      grouped: true,
      items: [
        {
          subheading: "Registered user routes",
          items: [
            { code: "POST /api/v1/user/signup", text: "Register a user" },
            { code: "POST /api/v1/user/login", text: "Log in a user" },
            { code: "DELETE /api/v1/:userId/delete", text: "Delete a user account" },
          ],
        },
        {
          subheading: "Student routes",
          items: [
            { code: "GET /api/v1/students", text: "Get all students" },
            { code: "GET /api/v1/students/:uid", text: "Get one student" },
            { code: "POST /api/v1/students/add-student", text: "Add a student" },
            { code: "PUT /api/v1/students/:uid", text: "Update a student" },
            { code: "DELETE /api/v1/students/:uid", text: "Delete a student" },
          ],
        },
      ],
    },
  ],
};
