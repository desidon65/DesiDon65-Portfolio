import heroDevVisual from '../assets/images/hero_dev_visual_1797255008610.jpg';
import projectWebsellersImg from '../assets/images/project_websellers_1797255008450.jpg';
import projectDiscordBotImg from '../assets/images/project_discord_bot_1797255010758.jpg';
import projectBusinessWebImg from '../assets/images/project_business_web_1797255011427.jpg';
import projectPortfolioImg from '../assets/images/project_portfolio_1797255011256.jpg';
import projectCustomWebappImg from '../assets/images/project_custom_webapp_1797255009518.jpg';
import type {PortfolioData} from '../types/portfolio';

export const HERO_VISUAL_URL = heroDevVisual;

export const GITHUB_USERNAME = 'desidon65';
export const GITHUB_PROFILE_URL = 'https://github.com/desidon65';
export const DISCORD_USER_ID = '1520986952608907436';
export const DISCORD_PROFILE_URL = `https://discord.com/users/${DISCORD_USER_ID}`;
export const WEB_SELLERS_INVITE_URL = 'https://discord.gg/Gc7BT6r89y';

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    name: 'DesiDon',
    role: 'Senior Developer at Web_Sellers',
    organization: 'Web_Sellers',
    mainExpertise: 'Website Development',
    professions: [
      'Software Developer',
      'Web Developer',
      'Discord Developer',
    ],
    heroTagline:
      "I'm a passionate developer specializing in modern website development, programming, Discord bot development, and creating powerful digital experiences.",
    aboutText:
      'I am DesiDon, a Senior Developer at Web_Sellers. I specialize in website development and enjoy building modern, responsive, and user-friendly digital experiences. I also work with programming languages, backend technologies, and Discord bot development.',
  },
  experience: {
    position: 'Senior Developer',
    organization: 'Web_Sellers',
    period: 'Active Leadership & Engineering',
    description:
      'I am a Senior Developer at Web_Sellers, specializing in modern website development, programming, Discord bot development, and building digital solutions.',
    focusAreas: [
      'Modern website architecture, responsive frontends, and UI/UX delivery',
      'Custom Discord bots, server automation, and custom command systems',
      'Backend API integration, Firebase/MongoDB/MySQL wiring, and maintenance',
    ],
  },
  expertise: [
    {
      id: 'business-websites',
      title: 'Business Website Development',
      description:
        'Structured, credible digital storefronts and corporate sites built to present services clearly and convert visitors across every device.',
      deliverables: ['Brand Architecture', 'Conversion Flows', 'SEO Readiness'],
      featured: true,
    },
    {
      id: 'portfolio-websites',
      title: 'Portfolio Website Development',
      description:
        'Distinctive personal and creative showcases crafted with clean typography, responsive grids, and interactive project presentation.',
      deliverables: ['Custom Layouts', 'Project Showcases', 'Fast Load Times'],
    },
    {
      id: 'landing-pages',
      title: 'Landing Page Development',
      description:
        'High-clarity campaign and product launch pages engineered for clear visual hierarchy, strong messaging, and smooth user journeys.',
      deliverables: ['Above-the-Fold Focus', 'Interactive CTAs', 'Mobile Polish'],
    },
    {
      id: 'ecommerce-websites',
      title: 'E-commerce Website Development',
      description:
        'Scalable online stores with intuitive product discovery, responsive catalog layouts, and dependable backend integration.',
      deliverables: ['Catalog Architecture', 'Cart & Checkout UI', 'Order Workflows'],
    },
    {
      id: 'responsive-design',
      title: 'Responsive Website Design',
      description:
        'Fluid interfaces that adapt cleanly across mobile phones, tablets, laptops, and wide desktop displays without layout drift.',
      deliverables: ['Mobile-First Grids', 'Touch-Friendly UI', 'Cross-Browser QA'],
    },
    {
      id: 'modern-ui-ux',
      title: 'Modern UI/UX Development',
      description:
        'Thoughtful interface design pairing clear typographic hierarchy, purposeful motion, and accessible contrast.',
      deliverables: ['Component Systems', 'Motion Transitions', 'Accessibility'],
    },
    {
      id: 'website-maintenance',
      title: 'Website Maintenance',
      description:
        'Continuous updates, dependency hygiene, visual refinements, and performance tuning to keep live platforms dependable.',
      deliverables: ['Code Refactoring', 'Asset Optimization', 'Issue Resolution'],
    },
    {
      id: 'fullstack-development',
      title: 'Frontend and Backend Development',
      description:
        'End-to-end engineering connecting modern React and Next.js interfaces with Node.js, Express.js, REST APIs, and databases.',
      deliverables: ['REST API Design', 'Database Schemas', 'Client-Server Sync'],
    },
  ],
  skillCategories: [
    {
      id: 'programming-languages',
      title: 'Programming Languages',
      subtitle: 'Core languages used across web, software, and systems work.',
      skills: [
        'JavaScript',
        'TypeScript',
        'Python',
        'Java',
        'C',
        'C++',
        'C#',
        'PHP',
      ],
    },
    {
      id: 'frontend-development',
      title: 'Frontend',
      subtitle: 'Modern UI engineering, styling systems, and responsive interfaces.',
      skills: [
        'HTML5',
        'CSS3',
        'React.js',
        'Next.js',
        'Tailwind CSS',
        'Bootstrap',
      ],
    },
    {
      id: 'backend-development',
      title: 'Backend',
      subtitle: 'Server-side architecture, APIs, and database integration.',
      skills: [
        'Node.js',
        'Express.js',
        'REST APIs',
        'Firebase',
        'MongoDB',
        'MySQL',
      ],
    },
    {
      id: 'discord-development',
      title: 'Discord Development',
      subtitle: 'Automated community tooling, custom commands, and API bots.',
      skills: [
        'Discord.js',
        'Discord Bot Development',
        'Discord Server Automation',
        'Custom Bot Commands',
        'API Integration',
      ],
    },
  ],
  projects: [
    {
      id: 'web-sellers',
      title: 'Web_Sellers',
      category: 'Organization & Web Platform',
      description:
        'Web development, community digital infrastructure, and Discord-integrated solutions built for Web_Sellers as Senior Developer.',
      technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'Node.js'],
      githubUrl: 'https://github.com/desidon65',
      liveUrl: '',
      imageUrl: projectWebsellersImg,
      isPlaceholderLink: false,
    },
    {
      id: 'discord-bot-projects',
      title: 'Discord Bot Projects',
      category: 'Discord Automation',
      description:
        'Modular Discord bots engineered with Discord.js for server automation, custom bot commands, moderation workflows, and API integration.',
      technologies: ['Discord.js', 'Node.js', 'REST APIs', 'MongoDB'],
      githubUrl: 'https://github.com/desidon65',
      liveUrl: '',
      imageUrl: projectDiscordBotImg,
      isPlaceholderLink: false,
    },
    {
      id: 'modern-business-websites',
      title: 'Modern Business Websites',
      category: 'Website Development',
      description:
        'Responsive commercial and corporate websites featuring clean visual hierarchy, service breakdowns, and mobile-first layouts.',
      technologies: ['Next.js', 'React.js', 'Tailwind CSS', 'SEO'],
      githubUrl: 'https://github.com/desidon65',
      liveUrl: '',
      imageUrl: projectBusinessWebImg,
      isPlaceholderLink: false,
    },
    {
      id: 'personal-portfolio-projects',
      title: 'Personal Portfolio Projects',
      category: 'UI/UX & Frontend',
      description:
        'Tailored developer and creator portfolios built with smooth motion transitions, modular components, and accessible dark themes.',
      technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'Vite'],
      githubUrl: 'https://github.com/desidon65',
      liveUrl: '',
      imageUrl: projectPortfolioImg,
      isPlaceholderLink: false,
    },
    {
      id: 'custom-web-applications',
      title: 'Custom Web Applications',
      category: 'Full-Stack Engineering',
      description:
        'End-to-end web applications pairing interactive frontend clients with Express.js, REST APIs, Firebase, MongoDB, and MySQL.',
      technologies: ['JavaScript', 'Express.js', 'Firebase', 'MySQL'],
      githubUrl: 'https://github.com/desidon65',
      liveUrl: '',
      imageUrl: projectCustomWebappImg,
      isPlaceholderLink: false,
    },
  ],
  contact: {
    discordUsername: 'desidon65',
    discordUserId: '1520986952608907436',
    githubUrl: 'https://github.com/desidon65',
    githubLabel: 'github.com/desidon65',
    email: 'bickyffkr@gmail.com',
  },
};
