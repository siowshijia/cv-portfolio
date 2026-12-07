// Edit this file to update the site. Put images in /public/images and reference them as 'images/name.png'.
export const profile = {
  name: 'Siow Shi Jia',
  title: 'Frontend Engineer',
  about:
    "A passionate Frontend Engineer with over 10 years of experience in building responsive web applications and cross-platform mobile applications using Vue.js, React Native, TypeScript, JavaScript, HTML and CSS. Experienced in translating UI/UX designs into functional and user-friendly interfaces, integrating APIs and collaborating closely with designers and backend developers to deliver meaningful digital products. With a keen eye for design, strong problem-solving skills and experience with AI-assisted development tools, I enjoy exploring new technologies, improving development workflows and building solutions that create a positive impact on users.",
  location: 'Singapore',
  email: 'siowshijia@gmail.com',
}

// image: put files in /public/images and reference as 'images/name.jpg'
// pdfs: put files in /public/pdfs; each opens in a popup on the site
export const projects = [
  {
    title: 'Sacred Saturn',
    kind: 'Freelance · Website design',
    tools: 'Sketch',
    image: 'images/sacred-saturn-snippet.jpg',
    summary: 'Website design for a Singapore astrology and tarot practice. I explored two layout directions: a starry, mystical long-scroll and a lighter, landscape-led version with events.',
    pdfs: [
      { label: 'View Layout 1', file: 'pdfs/sacred-saturn-layout-1.pdf' },
      { label: 'View Layout 2', file: 'pdfs/sacred-saturn-layout-2.pdf' },
    ],
  },
]

export const experience = [
  {
    role: "Senior Software Engineer (Frontend)", company: "Ufinity Pte Ltd", dates: "Mar 2024 – Present",
    project: "MOE Student Learning Space (SLS)",
    tools: "Vue.js 2 & 3, TypeScript, JavaScript, HTML, CSS, Carbon Design System, Figma, Git, GitHub Copilot, Claude and ChatGPT",
    methodology: "Agile",
    points: [
      "Develop and enhance frontend features for a nationwide digital learning platform supporting teaching and learning for teachers and students across Singapore.",
      "Contribute to the development and enhancement of key modules such as the Learning Management System, Assessment and Analytics modules.",
      "Translate Figma designs into functional, responsive and user-friendly interfaces using Vue.js, TypeScript and Carbon Design System.",
      "Collaborate closely with UI/UX designers, Business Analysts, Backend developers and QA teams to evaluate requirements, assess technical feasibility and deliver solutions.",
      "Participate in Vue 3 Composition API migration, code refactoring and reusable component development to improve code maintainability and scalability.",
      "Utilise AI-assisted development tools such as GitHub Copilot, Claude and ChatGPT to support feature implementation, code generation, debugging and technical problem-solving.",
      "Investigate and resolve production, regression, SIT and UAT issues to improve system stability and user experience.",
      "Participate in Agile development processes, including sprint planning, technical discussions, story point estimation and code reviews.",
    ],
  },
  {
    role: "Frontend Developer", company: "FastCo Pte Ltd", dates: "Jul 2022 – Sep 2023",
    project: "FastGig",
    tools: "React Native, JavaScript, REST APIs, Figma, Git",
    methodology: "Agile",
    points: [
      "Developed and maintained cross-platform mobile applications for iOS and Android using React Native, supporting a digital platform that connects job seekers with flexible employment opportunities.",
      "Translated UI/UX designs into functional, responsive and reusable mobile interface components.",
      "Integrated REST APIs and backend services to support application functionality and business requirements.",
      "Collaborated closely with UI/UX designers and Backend developers to deliver new product features and enhancements.",
      "Assisted with UI/UX design enhancements using Figma, considering usability and technical feasibility.",
      "Investigated and resolved application defects to improve system stability, functionality and user experience.",
      "Ensured consistent application functionality and user experience across iOS and Android devices.",
    ],
  },
  {
    role: "Frontend Web Developer", company: "Secretlab SG Pte Ltd", dates: "Jan 2020 – Jun 2022",
    project: "Secretlab Global E-commerce Platform",
    tools: "Shopify, Liquid, JavaScript, HTML, CSS, Figma",
    methodology: "Cross-functional Product Development",
    points: [
      "Developed and maintained multiple regional Shopify e-commerce stores supporting Secretlab's global customer base.",
      "Developed custom responsive frontend components using Shopify Liquid, JavaScript, HTML and CSS.",
      "Collaborated closely with UI/UX designers to implement partnership-themed product webpages, new product launches and marketing campaigns.",
      "Translated UI/UX designs into functional and visually engaging e-commerce interfaces while maintaining brand consistency and design standards.",
      "Managed backend product configurations and content across regional Shopify stores.",
      "Conducted cross-browser and cross-device compatibility checks, identifying and resolving design inconsistencies and functional defects.",
      "Collaborated with UI/UX designers and Backend developers to define project objectives, technical requirements, timelines and implementation approaches.",
    ],
  },
  {
    role: "Frontend Tech Lead", company: "WebImp Pte Ltd", dates: "Jan 2019 – Oct 2019",
    project: "Client Website, E-commerce & Web Application Development",
    tools: "HTML, CSS, JavaScript, PHP, Bootstrap, CodeIgniter, WordPress, WooCommerce, Magento, PrestaShop, Sketch",
    methodology: "Project-based Development",
    points: [
      "Led and coordinated a team of Frontend developers across multiple client website, e-commerce and web application projects.",
      "Assigned development tasks and managed team workloads according to project requirements and timelines.",
      "Monitored project progress and team performance to support timely delivery and efficient development workflows.",
      "Provided technical guidance, constructive feedback and development support to team members.",
      "Conducted code reviews to ensure code quality, maintainability and adherence to frontend development best practices.",
      "Evaluated websites and web applications for design accuracy, responsiveness, functionality and cross-browser compatibility.",
      "Continued hands-on frontend development while assisting team members in resolving technical challenges.",
      "Collaborated with project stakeholders to align technical implementation with client requirements.",
    ],
  },
  {
    role: "Frontend Developer", company: "WebImp Pte Ltd", dates: "Aug 2017 – Dec 2018",
    project: "Client Website, E-commerce & Web Application Development",
    tools: "HTML, CSS, JavaScript, PHP, Bootstrap, CodeIgniter, WordPress, WooCommerce, Magento, PrestaShop, Sketch",
    methodology: "Project-based Development",
    points: [
      "Developed over 20 custom-coded, responsive WordPress and WooCommerce websites for clients across various industries, tailored to their business requirements and UI/UX design specifications.",
      "Built and customised WordPress themes with user-friendly content management systems, enabling clients to independently manage website content.",
      "Translated UI/UX designs into functional and responsive website interfaces using HTML, CSS, JavaScript, PHP and Bootstrap.",
      "Collaborated with Backend developers to implement and integrate frontend components into CodeIgniter web applications.",
      "Maintained and enhanced existing Magento and PrestaShop e-commerce websites.",
      "Conducted quality assurance checks to ensure design accuracy, functionality and compatibility across browsers, devices and operating systems.",
    ],
  },
  {
    role: "Junior Web Developer", company: "Inspireomedia Pte Ltd", dates: "Apr 2015 – Aug 2017",
    project: "Client Website, E-commerce & Web Application Development",
    tools: "HTML, CSS, JavaScript, PHP, Bootstrap, WordPress, Laravel, Sketch",
    methodology: "Project-based Development",
    points: [
      "Developed and maintained responsive corporate websites for clients across various industries.",
      "Translated website designs into functional and responsive frontend interfaces using HTML, CSS, JavaScript, PHP and Bootstrap.",
      "Built and customised WordPress websites based on client requirements and design specifications.",
      "Collaborated with Backend developers to implement and integrate responsive frontend components into Laravel web applications.",
      "Conducted quality assurance checks on websites and web applications to ensure design accuracy, functionality and cross-device compatibility.",
      "Investigated and resolved website design and functionality issues.",
      "Prepared training manuals and user guides to assist clients in independently managing and maintaining their WordPress websites.",
    ],
  },
]

export const education = [
  { title: "Specialist Diploma in Information Systems Development", school: "Nanyang Polytechnic - Singapore", dates: "2018 - 2019" },
  { title: "Diploma in Interactive Media Informatics", school: "Temasek Polytechnic - Singapore", dates: "2012 - 2015" },
]

export const skills = [
  { group: "Programming Languages", items: "TypeScript, JavaScript (ES6+), HTML5, CSS3, PHP, Liquid" },
  { group: "Frameworks & Libraries", items: "Vue.js 3, React Native, Carbon Design System, Bootstrap" },
  { group: "UI/UX & Design", items: "Figma, Sketch, Responsive UI Development, UI/UX Implementation" },
  { group: "Backend & Data", items: "REST API Integration, MySQL" },
  { group: "Version Control & DevOps", items: "Git, GitHub / GitLab" },
  { group: "AI & Development", items: "Claude Code, GitHub Copilot, ChatGPT; code review and debugging of AI-generated code" },
]
