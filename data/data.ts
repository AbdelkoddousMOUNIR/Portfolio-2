import { link } from "fs";

export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Experience", link: "#experience" },
  { name: "Contact", link: "#contact" },
];

export const projects = [
  {
    id: 1,
    title: "Digild",
    des: "Digild is a community-driven brand offering a wide range of high-quality digital services, including web development, design, marketing, and video editing ...",
    img: "/images/digild.jpg",
    iconLists: [
      "/images/next.svg",
      "/images/tail.svg",
      "/images/ts.svg",
      "/images/stripe.webp",
      "/images/fm.svg",
    ],
    link: "https://digild.com/",
  },
  {
    id: 2,
    title: "Digild Templates",
    des: "Digild Templates is a project where we create a system to build website templates as fast as possible using components, blocs , pages structure so we use our prebuilt elements to create the websites",
    img: "/images/templates.png",
    iconLists: [
      "/images/next.svg",
      "/images/tail.svg",
      "/images/ts.svg",
      "/images/fm.svg",
    ],
    link: "https://templates.digild.com/",
  },
  {
    id: 3,
    title: "Bookilik Marketplace",
    des: "Bookilik Marketplace is a dynamic rental car marketplace connecting customers with trusted car rental agencies, offering seamless booking, competitive pricing, and diverse vehicle options.",
    img: "/images/bookilik.jpg",
    iconLists: [
      "/images/next.svg",
      "/images/tail.svg",
      "/images/ts.svg",
      "/images/express.png",
      "/images/redux.png",
    ],
    link: "https://marketplace.bookilik.com/",
  },
  {
    id: 4,
    title: "Do It",
    des: "Do It is a powerful to-do list application with authentication, allowing users to securely manage tasks.",
    img: "/images/doit.jpg",
    iconLists: [
      "/images/re.svg",
      "/images/tail.svg",
      "/images/express.png",
      "/images/mongodb.png",
      "/images/node-js.png",
    ],
    link: "https://doitproject.netlify.app",
  },
  {
    id: 5,
    title: "Abdo Shop",
    des: "Abdo Shop is an e-commerce store offering a variety of products across different categories, with the convenience of cash on delivery (COD) payment options.",
    img: "/images/shop.jpg",
    iconLists: ["/images/re.svg", "/images/redux.png", "/images/sass.png"],
    link: "https://abdoshop.netlify.app",
  },
];

export const workExperience = [
  {
    id: 1,
    title: "Founder Of Bookilik",
    desc: "The visionary behind bookilik.com, responsible for developing and launching the platform.",
    className: "md:col-span-2",
    thumbnail: "/images/exp1.svg",
  },
  {
    id: 2,
    title: "Co-Founder Of Digild",
    desc: "Co-Founder and developer behind Digild, a community-driven brand that offers digital services like web development, design, and marketing.",
    className: "md:col-span-2",
    thumbnail: "/images/exp2.svg",
  },
  {
    id: 3,
    title: "Freelance Web Developer",
    desc: "Led the dev of web apps for clients, from initial concept to deployment.",
    className: "md:col-span-2",
    thumbnail: "/images/exp3.svg",
  },
  {
    id: 4,
    title: "Lead Frontend Developer",
    desc: "Developed and maintained user-facing features using modern frontend technologies.",
    className: "md:col-span-2",
    thumbnail: "/images/exp4.svg",
  },
];

export const testimonials = [
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
];

export const companies = [
  {
    id: 1,
    name: "cloudinary",
    img: "/images/cloud.svg",
    nameImg: "/images/cloudName.svg",
  },
  {
    id: 2,
    name: "appwrite",
    img: "/images/app.svg",
    nameImg: "/images/appName.svg",
  },
  {
    id: 3,
    name: "HOSTINGER",
    img: "/images/host.svg",
    nameImg: "/images/hostName.svg",
  },
  {
    id: 4,
    name: "stream",
    img: "/images/s.svg",
    nameImg: "/images/streamName.svg",
  },
  {
    id: 5,
    name: "docker.",
    img: "/images/dock.svg",
    nameImg: "/images/dockerName.svg",
  },
];

export const socialMedia = [
  {
    id: 1,
    img: "/images/git.svg",
    link: "https://github.com/AbdelkoddousMOUNIR",
  },
  {
    id: 3,
    img: "/images/link.svg",
    link: "https://www.linkedin.com/in/abdelkoddous-mounir-50373a294/",
  },
];

export const slugs = [
  "typescript",
  "javascript",
  "react",
  "html5",
  "css3",
  "nodedotjs",
  "express",
  "nextdotjs",
  "prisma",
  "nginx",
  "vercel",
  "docker",
  "git",
  "jira",
  "github",
  "figma",
  "redux",
  "stripe",
  "mongodb",
  "reactQuery",
  "next",
  "shadcn",
  "mui",
];
