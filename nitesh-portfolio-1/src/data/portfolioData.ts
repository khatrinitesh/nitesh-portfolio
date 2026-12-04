export interface SkillItem {
  name: string;
  level: string;
  icon: string;
  invertDark?: boolean;
}

export interface ExperienceLink {
  label: string;
  url: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  description: string;
  logo: string;
  projectLink?: string;
  projectName?: string;
  projectLinks?: ExperienceLink[];
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: number;
  title: string;
  tech: string;
  category: 'react-next' | 'typescript' | 'web-brand';
  liveUrl?: string;
  liveLinks?: ProjectLink[];
  src?: string;
  alt: string;
}

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const PORTFOLIO_DATA = {
  name: 'Nitesh Khatri',
  title: 'Senior React Frontend UI Developer',
  heroKicker: 'Frontend developer & UI engineer',
  heroLead:
    'I build thoughtful, high-performance digital experiences with modern frontend technology and a passion for refined interfaces.',
  about:
    'I build scalable frontend systems using React, TypeScript, and modern architecture patterns. I focus on performance, maintainable code, and polished user interfaces.',
  graduation:
    'B.Com (Bachelor of Commerce) - 2010, H. R. College of Commerce and Economics, Churchgate, Mumbai',
  mobile: '+91-9920767524',
  profileImage: '/assets/img/profile.jpg',
  logoImage: '/assets/img/logo-nk.png',
  resumeUrl: '/assets/pdf/nitesh-khatri-resume-front-end-ui-developer.pdf',
  resumeFilename: 'nitesh-khatri-resume-front-end-ui-developer.pdf',
  social: {
    github: 'https://github.com/khatrinitesh',
    linkedin: 'https://www.linkedin.com/in/nitesh-khatri-9892712a/',
    email: 'mailto:nitesh.khatri88@gmail.com?subject=Hello%20Nitesh',
    whatsapp:
      'https://api.whatsapp.com/send/?phone=919920767524&text=Hello+Nitesh&type=phone_number&app_absent=0',
  },
  skills: [
    { name: 'HTML5', level: '', icon: '/assets/img/skills/html5.svg' },
    { name: 'CSS3', level: '', icon: '/assets/img/skills/css3.svg' },
    { name: 'SASS / SCSS', level: '', icon: '/assets/img/skills/sass.svg' },
    { name: 'JavaScript', level: '', icon: '/assets/img/skills/javascript.svg' },
    { name: 'Python', level: '', icon: '/assets/img/skills/python.svg' },
    { name: 'React', level: '', icon: '/assets/img/skills/react.svg' },
    { name: 'Ionic', level: '', icon: '/assets/img/skills/ionic.svg' },
    { name: 'React Router', level: '', icon: '/assets/img/skills/reactrouter.svg' },
    { name: 'Next.js', level: '', icon: '/assets/img/skills/nextjs.svg', invertDark: true },
    { name: 'TypeScript', level: '', icon: '/assets/img/skills/typescript.svg' },
    { name: 'AI', level: '', icon: '/assets/img/skills/ai.svg', invertDark: true },
    { name: 'TanStack', level: '', icon: '/assets/img/skills/tanstack.svg', invertDark: true },
    { name: 'GitHub', level: '', icon: '/assets/img/skills/github.svg', invertDark: true },
    { name: 'WordPress', level: '', icon: '/assets/img/skills/wordpress.svg' },
    { name: 'Git', level: '', icon: '/assets/img/skills/git.svg' },
    { name: 'Bootstrap', level: '', icon: '/assets/img/skills/bootstrap.svg' },
    { name: 'TailwindCSS', level: '', icon: '/assets/img/skills/tailwind.svg' },
    {
      name: 'Responsive Web Design',
      level: '',
      icon: '/assets/img/skills/rwd.svg',
      invertDark: true,
    },
    { name: 'Zustand', level: '', icon: '/assets/img/skills/zustand.svg' },
    { name: 'Netlify', level: '', icon: '/assets/img/skills/netlify.svg' },
    { name: 'Vercel', level: '', icon: '/assets/img/skills/vercel.svg' },
    { name: 'Adobe Photoshop', level: '', icon: '/assets/img/skills/photoshop.svg' },
    { name: 'Adobe XD', level: '', icon: '/assets/img/skills/xd.svg' },
    { name: 'Figma', level: '', icon: '/assets/img/skills/figma.svg' },
    { name: 'Zeplin', level: '', icon: '/assets/img/skills/zeplin.png' },
    { name: 'Adobe Illustrator', level: '', icon: '/assets/img/skills/illustrator.svg' },
    { name: 'Sublime Text', level: '', icon: '/assets/img/skills/sublime.svg' },
    { name: 'VS Code Editor', level: '', icon: '/assets/img/skills/vscode.svg' },
  ] as SkillItem[],
  experience: [
    {
      company: 'ADSMN INTERACTIVE',
      role: 'Sr. ReactJS | Next.JS | Front-End | UI Developer & Designer',
      duration: '08/2023 – Present',
      description:
        'Web & Mobile applications were developed using React, Next.js, and TypeScript, implementing scalable state management with Zustand and reusable custom hooks. Designed and built responsive, high-performance user interfaces with Tailwind CSS, modern CSS animations, and responsive web design principles. Enhanced user experience with advanced animations using Framer Motion and GSAP, creating smooth, interactive, and visually engaging interfaces. Integrated RESTful APIs to power dynamic features across platforms. Collaborated with cross-functional teams to deliver projects on time and within budget. Contributed to the development, optimization, and maintenance of front-end applications, improving performance, usability, and overall business efficiency.',
      logo: '/assets/img/companies/adsmn.jpg',
      projectLink: 'https://www.adsmn.in/',
    },
    {
      company: 'ASSUREKIT',
      role: 'Front-End/UI Designer & Developer',
      duration: '06/2022 – 07/2023',
      description:
        'Product Insurance web app and mobile app using Angular and React. Created a custom responsive web application to replace legacy systems, worked on insurance domain features like HTML invoices, PDF generation, and dynamic content. Used Bitbucket & Git for version control, and converted Figma/Photoshop/XD designs into functional Angular & React apps.',
      logo: '/assets/img/companies/assurekit.jpg',
      projectLink: 'https://www.assurekit.com',
    },
    {
      company: 'IC4',
      role: 'Front-End/UI Designer & Developer',
      duration: '09/2021 - 05/2022',
      description:
        'Converted Adobe XD and Photoshop designs into React components using React Bootstrap, Material-UI, Hooks, Rest API with Fetch & Axios, and Tailwind CSS. Developed new user-facing features, optimized components for performance, and maintained code review workflow using Git.',
      logo: '/assets/img/companies/ic4.png',
      projectLink: 'https://ic4.health/',
    },
    {
      company: 'PIKATECK',
      role: 'Front-End/UI Designer & Developer',
      duration: '10/2018 - 08/2021',
      description:
        'Collaborated with design and development teams to deliver optimized ReactJS applications using React Router, Hooks, Fetch API, React Bootstrap & Bootstrap 5.0.2. Converted designs into responsive web apps and maintained cross-device compatibility.',
      logo: '/assets/img/companies/pikateck.svg',
      projectLink: 'https://www.pikateck.com/',
    },
    {
      company: 'AMBAB INFOTECH',
      role: 'Front-End/UI Designer & Developer',
      duration: '10/2015 - 09/2018',
      description:
        'Converted Photoshop layouts to HTML5, CSS3, JavaScript, and jQuery. Developed integrated IT solutions and assisted in project estimations.',
      logo: '/assets/img/companies/ambab.jpg',
      projectLink: 'https://www.ambab.com/',
    },
    {
      company: 'NINE DOTS TECHNOLOGIES',
      role: 'UI Designer & Developer',
      duration: '11/2014 - 09/2015',
      description:
        'Single-handedly developed and designed websites using HTML, CSS, JavaScript, and jQuery.',
      logo: '/assets/img/companies/ninedots.png',
      projectLink: 'https://www.ninedots.in/',
    },
    {
      company: 'MediaTree',
      role: 'Web Designer (Trainee)',
      duration: '07/2013 - 11/2014',
      description:
        'Created web templates, logos, brochures, business cards, and recommended a new website design.',
      logo: '/assets/img/companies/mediatree.jpg',
      projectLink: 'https://www.mediatree.co.in/',
    },
  ] as ExperienceItem[],
  projects: [
    {
      id: 1,
      title: 'Sensodyne - WDD Microsite',
      tech: 'HTML/CSS/JS + PHP',
      category: 'web-brand',
      liveUrl: 'https://sensodyne-wdd-23.xplab.in/',
      src: '/assets/img/project/project-sensodyne.png',
      alt: 'Sensodyne Project',
    },
    {
      id: 2,
      title: '5 Star x YTFF - MD',
      tech: 'HTML/CSS/JS + PHP',
      category: 'web-brand',
      liveUrl: 'https://5star-ytff-23.onmlab.in/',
      src: '/assets/img/project/project-5star-ytff.png',
      alt: '5 Star YTFF',
    },
    {
      id: 3,
      title: 'CDM - Sittogether x ICC',
      tech: 'HTML/CSS/JS + PHP',
      category: 'web-brand',
      liveUrl: 'https://cdm-sittogether.onmlab.in/',
      src: '/assets/img/project/project-cdm-sittogether.png',
      alt: 'Cadbury ICC',
    },
    {
      id: 4,
      title: 'ITC Mixpod',
      tech: 'HTML/CSS/JS + PHP',
      category: 'web-brand',
      liveUrl: 'https://mixpod-main.onmlab.in/',
      src: '/assets/img/project/project-mixpod.png',
      alt: 'ITC Mixpod',
    },
    {
      id: 5,
      title: 'Asian Paint - Mera Wala Mood',
      tech: 'HTML/CSS/JS + PHP',
      category: 'web-brand',
      liveUrl: 'https://ap-mood.onmlab.in/',
      src: '/assets/img/project/project-asian-paint.png',
      alt: 'Asian Paint',
    },
    {
      id: 6,
      title: 'Cadbury 5 Star - IMC Universit',
      tech: 'HTML/CSS/JS + PHP',
      category: 'web-brand',
      liveUrl: 'https://5star-university-23.onmlab.in/',
      src: '/assets/img/project/project-5star-university.png',
      alt: '5 Star University',
    },
    {
      id: 7,
      title: 'Choclairs (React + Tailwind)',
      tech: 'React + TailwindCSS',
      category: 'react-next',
      liveUrl: 'https://choclairs-birthday-24.onmlab.in/',
      src: '/assets/img/project/project-choclairs.png',
      alt: 'Choclairs',
    },
    {
      id: 8,
      title: 'Toblerone VDay 24',
      tech: 'React + TailwindCSS',
      category: 'react-next',
      liveUrl: 'https://toblerone-vday-24.onmlab.in/',
      src: '/assets/img/project/project-toblerone-vday.png',
      alt: 'Toblerone',
    },
    {
      id: 9,
      title: 'Siemens Event',
      tech: 'HTML + CSS + PHP',
      category: 'web-brand',
      liveUrl: 'https://siemens-restage-launch.onmlab.in/',
      src: '/assets/img/project/project-siemens.png',
      alt: 'Siemens',
    },
    {
      id: 10,
      title: 'Chocobakes',
      tech: 'React + TailwindCSS',
      category: 'react-next',
      liveUrl: 'https://chocobakes.onmlab.in/',
      src: '/assets/img/project/project-chocobakes.png',
      alt: 'Chocobakes',
    },
    {
      id: 11,
      title: '5 Star VDay 24',
      tech: 'React + TailwindCSS',
      category: 'react-next',
      liveUrl: 'https://5star-vday-24.onmlab.in/',
      src: '/assets/img/project/project-5star-vday.png',
      alt: '5 Star VDay 24',
    },
    {
      id: 12,
      title: 'Cadbury Silk',
      tech: 'HTML/CSS/JS + PHP',
      category: 'web-brand',
      liveUrl: 'https://www.cadburysilk.com/',
      src: '/assets/img/project/project-silk.png',
      alt: 'Silk',
    },
    {
      id: 13,
      title: 'Creative Interiors',
      tech: 'Next.js + TailwindCSS',
      category: 'react-next',
      liveUrl: 'https://www.increative.in/',
      src: '/assets/img/project/project-increative.png',
      alt: 'Creative Interiors',
    },
    {
      id: 14,
      title: 'Celebrations Diwali',
      tech: 'React Typescript + TailwindCSS',
      category: 'typescript',
      liveUrl: 'https://celebration-diwali-24.onmlab.in/',
      src: '/assets/img/project/project-celebration-diwali.png',
      alt: 'Celebrations Diwali',
    },
    {
      id: 15,
      title: 'Maaza Bottlers Conference 25',
      tech: 'React Typescript + TailwindCSS',
      category: 'typescript',
      liveUrl: 'https://maaza-bottlers-conference-25.onmlab.in/',
      src: '/assets/img/project/project-maaza-bottlers-conference-25.png',
      alt: 'Maaza Bottlers Conference 25',
    },
    {
      id: 16,
      title: 'Indianis Dentris - Cottage',
      tech: 'React Typescript + TailwindCSS',
      category: 'typescript',
      liveUrl: 'https://colgate-ind-dentris-stag-25.onmlab.in/',
      src: '/assets/img/project/project-cottage.png',
      alt: 'Indianis Dentris - Cottage',
    },
    {
      id: 17,
      title: 'CDM Miniatures',
      tech: 'React Typescript + TailwindCSS',
      category: 'typescript',
      liveUrl: 'https://cdm-miniatures-ramadan-uae-stag-25.onmlab.in/',
      src: '/assets/img/project/project-cdm-miniatures.png',
      alt: 'CDM Miniatures',
    },
    {
      id: 18,
      title: 'De Beers Indra Online',
      tech: 'React Typescript + TailwindCSS',
      category: 'typescript',
      liveUrl: 'https://indraonline.in/',
      src: '/assets/img/project/project-debeers-indra-online.png',
      alt: 'De Beers Indra Online',
    },
    {
      id: 19,
      title: 'Milka France Pokora',
      tech: 'React Typescript + TailwindCSS',
      category: 'typescript',
      liveUrl: 'https://milka-france-pokora-stag-26.onmlab.in/',
      src: '/assets/img/project/project-milka-france-pokora.png',
      alt: 'Milka France Pokora',
    },
    {
      id: 20,
      title: 'Faredown',
      tech: 'HTML/CSS/JS + ASP.NET',
      category: 'web-brand',
      liveUrl: 'https://faredowntechnologies.pikateck.com/',
      src: '/assets/img/project/project-faredown.png',
      alt: 'Faredown',
    },
    {
      id: 21,
      title: 'IC4 Health',
      tech: 'HTML/CSS/JS + ASP.NET',
      category: 'web-brand',
      liveUrl: 'https://ic4.health/',
      src: '/assets/img/project/project-ic4health.png',
      alt: 'IC4 Health',
    },
    {
      id: 22,
      title: 'Ogilvy Basecamp',
      tech: 'React Typescript + Tanstack + TailwindCSS + Framer motion animation + Embla Carousel',
      category: 'typescript',
      liveLinks: [
        {
          label: 'Participants',
          url: 'https://theme-vercel.base-camp-stag-26.onmlab.in/workshops/c556c0/participants',
        },
        {
          label: 'Big Screen',
          url: 'https://theme-vercel.base-camp-stag-26.onmlab.in/workshops/c556c0/big-screen',
        },
      ],
      alt: 'Ogilvy Basecamp workshop experience',
    },
  ] as ProjectItem[],
};
