
import {
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  work1,
  work2,
  work3
} from "../assets";
import { 
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiRedux,
  SiTailwindcss,
  SiNodedotjs,
  SiMongodb,
  SiThreedotjs,
  SiGit,
  SiFigma,
  SiDocker
} from 'react-icons/si';

export const floatingElements = [
    {id: 1, x: '10%', y: '20%', delay: 0.2},
    { id: 2, x: "85%", y: "40%", delay: 0.5 },
    { id: 3, x: "20%", y: "70%", delay: 0.8 },
    { id: 4, x: "75%", y: "80%", delay: 1.1 }
]

export const roles = ['Web Developer', '3D Artist', 'UI/UX Designer', 'Full Stack Developer', 'Creative Coder']


export const navLink = [
    {
        id: 'about',
        title: 'About'
    },
    {
        id: 'myWorks',
        title: 'Work'
    },
    {
        id: 'testimonials',
        title: 'Testimonials'
    },
    {
        id: 'contact',
        title: 'Contact'
    }
]

export const headingArr = ['H', 'i', ',', ' ', 'I', "'", 'm']



export const tabs = [
    { id: "about", label: "About Me", icon: "👨‍💻" },
    { id: "skills", label: "Skills", icon: "🚀" },
    { id: "experience", label: "Experience", icon: "📈" },
    { id: "philosophy", label: "Philosophy", icon: "🎯" }
]

export const content = {
    about: {
        title: "The Developer",
        text: "I'm a passionate full-stack developer with over 3 years of experience crafting digital solutions that blend innovative technology with elegant design. My journey in web development began with a curiosity about how things work, which evolved into a deep expertise in modern frameworks and architectures.",
        highlights: [
            "🎯 Focus on user-centric design",
            "⚡ Performance optimization expert",
            "🔧 Clean, maintainable code",
            "🤝 Collaborative team player"
        ]
    },
    skills: {
      title: "Technical Arsenal",
      text: "Mastering a diverse tech stack that enables me to tackle any challenge. From pixel-perfect frontends to scalable backends, I bring comprehensive solutions to the table.",
      highlights: [
        "⚛️ React & Next.js Specialist",
        "📱 Full-Stack Development",
        "🎨 UI/UX Implementation",
        "🚀 Performance & SEO"
      ]
    },
    experience: {
      title: "Journey & Growth",
      text: "With 50+ successful projects and 30+ satisfied clients, I've honed my skills across various industries and project scales. Each project teaches me something new and pushes my boundaries further.",
      highlights: [
        "📊 50+ Projects Delivered",
        "🤝 30+ Happy Clients",
        "⏳ 3+ Years Experience",
        "📈 Continuous Learning"
      ]
    },
    philosophy: {
      title: "Development Philosophy",
      text: "I believe great software is built at the intersection of technology, design, and human psychology. Every line of code should serve a purpose and contribute to an exceptional user experience.",
      highlights: [
        "💡 Solve Real Problems",
        "🎨 Beauty in Simplicity",
        "📚 Never Stop Learning",
        "🌟 Exceed Expectations"
      ]
    }
}

export const statArr = [
    { value: "50+", label: "Projects", delay: 0 },
    { value: "30+", label: "Clients", delay: 0.1 },
    { value: "3+", label: "Years", delay: 0.2 },
    { value: "100%", label: "Dedication", delay: 0.3 },
]

export const experiences = [
  {
    title: "React.js Developer",
    company_name: "Starbucks",
    icon: starbucks,
    current:true,
    iconBg: "#383E56",
    date: "March 2020 - April 2021",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  {
    title: "React Native Developer",
    company_name: "Tesla",
    icon: tesla,
    current:false,
    iconBg: "#E6DEDD",
    date: "Jan 2021 - Feb 2022",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  {
    title: "Web Developer",
    company_name: "Shopify",
    icon: shopify,
    current:false,
    iconBg: "#383E56",
    date: "Jan 2022 - Jan 2023",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  {
    title: "Full stack Developer",
    company_name: "Meta",
    icon: meta,
    current:false,
    iconBg: "#E6DEDD",
    date: "Jan 2023 - Present",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
];


export const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
};

export const cardVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.8,
      y: 20 
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
    hover: {
      y: -10,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
      },
    },
};

export const iconVariants = {
  normal: { scale: 1 },
  hover: { scale: 1.15, rotate: 5 },
  active: { scale: 1.1, rotate: 0 }
};

export const technologies = [
  { name: "HTML 5", icon: SiHtml5, color: "text-orange-500" },
  { name: "CSS 3", icon: SiCss3, color: "text-blue-500" },
  { name: "JavaScript", icon: SiJavascript, color: "text-yellow-500" },
  { name: "TypeScript", icon: SiTypescript, color: "text-blue-600" },
  { name: "React JS", icon: SiReact, color: "text-cyan-400" },
  { name: "Redux Toolkit", icon: SiRedux, color: "text-purple-500" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-500" },
  { name: "Node JS", icon: SiNodedotjs, color: "text-green-500" },
  { name: "MongoDB", icon: SiMongodb, color: "text-green-600" },
  { name: "Three JS", icon: SiThreedotjs, color: "text-gray-400" },
  { name: "git", icon: SiGit, color: "text-red-500" },
  { name: "figma", icon: SiFigma, color: "text-purple-600" },
  { name: "docker", icon: SiDocker, color: "text-blue-400" },
]


export const projects = [
  {
    name: "Car Rent",
    description:
      "Web-based platform that allows users to search, book, and manage car rentals from various providers, providing a convenient and efficient solution for transportation needs.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: work1,
    source_code_link: "https://github.com/",
  },
  {
    name: "Job IT",
    description:
      "Web application that enables users to search for job openings, view estimated salary ranges for positions, and locate available jobs based on their current location.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "scss",
        color: "pink-text-gradient",
      },
    ],
    image: work2,
    source_code_link: "https://github.com/",
  },
  {
    name: "Trip Guide",
    description:
      "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "supabase",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: work3,
    source_code_link: "https://github.com/",
  },
];


export const keyPoints = [
    { label: "Satisfied Clients", value: "100+" },
    { label: "Projects", value: "500+" },
    { label: "Experience", value: "5+" },
    { label: "Rating", value: "4.9" },
]


export const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];