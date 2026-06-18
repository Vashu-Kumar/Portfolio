// Skills Section Logo's

import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';


import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';


import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import sqlLogo from './assets/tech_logo/sql.png'


import javaLogo from './assets/tech_logo/java.png';


import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import vercelLogo from './assets/tech_logo/vercel.png';

{ /* ----------------------PROJECT LOGO ----------------*/ }
import movierecLogo from './assets/work_logo/movie_rec.png';
import libraryLogo from './assets/work_logo/central_library.png';


{ /* ----------------------EDUCATION LOGO ----------------*/ }
import upsLogo from './assets/education_logo/ups_logo.png';



{ /* ------------------------------SKILL INFO --------------------------------- */ }

export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'GSAP', logo: gsapLogo },
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'SQL', logo: sqlLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'Java', logo: javaLogo },
      { name: 'JavaScript', logo: javascriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Vercel', logo: vercelLogo },
    ],
  },
];


{ /* ------------------------------ EDUCATION INFO ---------------------------------*/ }
export const education = [
  {
    id: 0,
    img: upsLogo,
    school: "Udaishwar Public School, Haridwar, Uttarakhand",
    date: "Apr 2022 - Mar 2023",
    grade: "77.4%",
    desc: `Completed Class 12 under the CBSE board with Physics, Chemistry, Mathematics, Informatics Practices.`,
    degree: "CBSE (Class XII)",
    // subjects: [
    //   { name: "English", marks: 89 },
    //   { name: "Mathematics", marks: 55 },
    //   { name: "Physics", marks: 79 },
    //   { name: "Chemistry", marks: 90 },
    //   { name: "Informatics Practices", marks: 74 },
    //   { name: "Physical Education", marks: 81 },
    // ],
  },
  {
    id: 1,
    img: upsLogo,
    school: "Udaishwar Public School, Haridwar, Uttarakhand",
    date: "Apr 2020 - Mar 2021",
    grade: "78.4%",
    desc: `Completed Class 10 under the CBSE board with Mathematics, Science, and Information Technology.`,
    degree: "CBSE (Class X)",
    // subjects: [
    //   { name: "English", marks: 71 },
    //   { name: "Hindi", marks: 95 },
    //   { name: "Mathematics", marks: 83 },
    //   { name: "Science", marks: 61 },
    //   { name: "Social Science", marks: 82 },
    //   { name: "Information Technology", marks: 91 },
    // ],
  },
];


{ /* ----GITHUB AND WEBAPP LINK OF EACH PROJECTS IF DEPLOYED-----------------*/ }

export const projects = [
  {
    id: 0,
    title: "MovieRecommender",
    description:
      "A React-based web application that provides movie recommendations based on different criteria, such as genres, user preferences, and popular trends. The intuitive design and smooth experience make it a go-to app for movie enthusiasts.",
    image: movierecLogo,
    tags: ["React JS", "API", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/Vashu-Kumar/MovieRecommender",
    webapp: "https://movie-recommender-six-kappa.vercel.app/",
  },
  {
    id: 1,
    title: "Library Management System",
    description:
      "A comprehensive library management system designed to streamline the operations of libraries. It offers features for cataloging books, managing user accounts, and tracking borrowing activities.",
    image: libraryLogo,
    tags: ["React JS", "Tailwind CSS", "Java", "Spring Boot", "PostgreSQL"],
    github: "https://github.com/Vashu-Kumar/LibraryManagementFrontend.git",
    webapp: "https://library-management-frontend-gold.vercel.app/",
  },
];

