import type { LucideIcon } from 'lucide-react';
import {
  Accessibility,
  BarChart3,
  BrainCircuit,
  Building,
  Building2,
  ClipboardList,
  Cloud,
  Code2,
  Globe,
  GraduationCap,
  HardHat,
  HeartHandshake,
  Home,
  Landmark,
  Layers,
  Map,
  RefreshCw,
  Rocket,
  Scale,
  Smartphone,
  Sprout,
  Stethoscope,
  Store,
  TrendingUp,
  Users,
  Wrench,
  Handshake,
} from 'lucide-react';

export interface TechService {
  id: string;
  num: string;
  title: string;
  icon: LucideIcon;
  description: string;
  items: string[];
  closingNote?: string;
}

export const softwarePageConfig = {
  path: '/software-website-development',
  navLabel: 'Software & Technology',
  pageTitle: 'Software Engineering & Website Development',
  seoTitle: 'Custom Software & Website Development | Baystate Planning',
  metaDescription:
    'Baystate Planning & Consulting Group provides custom software engineering, website development, mobile applications, government technology, AI automation, and digital transformation services nationwide.',
  heroImage:
    'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1800&q=80',
  primaryCta: { label: 'Request a Proposal', href: '/#contact' },
  secondaryCta: { label: 'Schedule a Consultation', href: '/#contact' },
  contactCta: { label: 'Contact Our Team', href: '/#contact' },
};

export const softwareHero = {
  eyebrow: 'Software & Technology',
  heading: 'Software Engineering, Website Development & Digital Transformation',
  tagline: 'Building Technology. Empowering Organizations. Transforming Communities.',
  description:
    'At Baystate Planning & Consulting Group, we bring together technology, strategic planning, and innovation to deliver customized digital solutions for public and private organizations.',
};

export const softwareIntro = {
  paragraphs: [
    'From building software from the ground up to designing modern websites and enterprise platforms, we help organizations streamline operations, enhance accessibility, improve service delivery, and achieve sustainable growth.',
    'Our multidisciplinary approach combines software engineering, business analysis, urban planning, data analytics, and user-centered design to develop practical, secure, and scalable technology solutions.',
  ],
  disciplines: [
    'Software Engineering',
    'Business Analysis',
    'Urban Planning',
    'Data Analytics',
    'User-Centered Design',
  ],
};

export const techServices: TechService[] = [
  {
    id: 'custom-software',
    num: '01',
    title: 'Custom Software Design, Development & Engineering',
    icon: Code2,
    description:
      'We design, build, and implement custom software from the ground up. Whether you are developing a new digital product, replacing an outdated system, or building an enterprise-level platform, we transform your vision into a fully functional software solution.',
    items: [
      'Custom software architecture and engineering',
      'Front-end and back-end development',
      'Full-stack software development',
      'Enterprise software development',
      'Web-based application development',
      'Software as a Service (SaaS) development',
      'Custom CRM and ERP systems',
      'Database design and development',
      'Application and case management systems',
      'Document management platforms',
      'Customer and employee portals',
      'API development and third-party integrations',
      'Legacy software modernization',
      'Software testing and quality assurance',
      'Software maintenance and technical support',
    ],
    closingNote:
      'We build software around your organization’s unique requirements, workflows, and long-term objectives rather than relying on one-size-fits-all solutions.',
  },
  {
    id: 'website-development',
    num: '02',
    title: 'Website Design & Development',
    icon: Globe,
    description:
      'We create modern, responsive, accessible, and high-performing websites that strengthen your digital presence and improve the user experience.',
    items: [
      'Custom website design and development',
      'Municipal and government websites',
      'Corporate and nonprofit websites',
      'E-commerce website development',
      'Website redesign and modernization',
      'Website migration and content management',
      'WordPress and custom CMS development',
      'UI/UX design',
      'ADA accessibility and WCAG alignment',
      'Mobile-responsive website design',
      'Search engine optimization (SEO)',
      'Multilingual website development',
      'Website hosting and maintenance',
      'Website security and performance optimization',
      'Third-party platform integrations',
    ],
    closingNote:
      'Our websites are designed to balance visual appeal, functionality, accessibility, and long-term performance.',
  },
  {
    id: 'mobile-apps',
    num: '03',
    title: 'Mobile Application Development',
    icon: Smartphone,
    description:
      'We design and build mobile applications that connect organizations with their customers, employees, residents, and communities.',
    items: [
      'iOS and Android application development',
      'Cross-platform mobile applications',
      'Custom business applications',
      'Government and community service applications',
      'Customer-facing mobile platforms',
      'Internal employee applications',
      'Mobile payment and notification integrations',
      'Mobile application maintenance and updates',
    ],
  },
  {
    id: 'government-technology',
    num: '04',
    title: 'Government Technology & Municipal Software',
    icon: Landmark,
    description:
      'With expertise in urban planning, housing, public administration, and technology, Baystate understands the complex operational and regulatory needs of government agencies. We develop customized digital solutions that improve administrative efficiency, transparency, public engagement, and service delivery.',
    items: [
      'Municipal website development and modernization',
      'Housing and rental assistance management software',
      'Planning and zoning management systems',
      'Building permitting and inspection software',
      'Licensing and regulatory compliance platforms',
      'Code enforcement management systems',
      'Grant and funding management software',
      'Contract and procurement management systems',
      'Applicant, owner, and resident portals',
      'Public engagement and community participation platforms',
      'Online application and submission systems',
      'Case and document management software',
      'Affordable housing management platforms',
      'GIS and property management systems',
      'Public-facing dashboards and reporting tools',
    ],
    closingNote:
      'Our solutions are designed to support municipalities, housing authorities, regional planning organizations, and government agencies in modernizing their operations and improving access to public services.',
  },
  {
    id: 'ai-automation',
    num: '05',
    title: 'Artificial Intelligence & Business Automation',
    icon: BrainCircuit,
    description:
      'We help organizations leverage artificial intelligence and automation to simplify complex processes, reduce administrative workloads, and improve operational efficiency.',
    items: [
      'Custom AI-powered software development',
      'AI chatbots and virtual assistants',
      'Intelligent workflow automation',
      'Automated notifications and communications',
      'Document processing and management',
      'AI-enabled knowledge management systems',
      'Business process automation',
      'Customer service automation',
      'Data-driven decision-support tools',
      'AI integration with existing software',
      'Robotic process automation (RPA)',
    ],
    closingNote:
      'We focus on practical AI solutions that address real organizational challenges while supporting responsible data management and human oversight.',
  },
  {
    id: 'business-analysis',
    num: '06',
    title: 'Business Analysis & Technology Consulting',
    icon: ClipboardList,
    description:
      'Successful technology begins with understanding the organization behind it. We work closely with stakeholders to identify challenges, evaluate existing systems, define requirements, and develop effective technology strategies.',
    items: [
      'Business and functional requirements development',
      'Software requirements documentation',
      'Business process mapping and improvement',
      'Current-state and future-state analysis',
      'Software gap analysis',
      'Technology needs assessments',
      'Digital transformation strategies',
      'System architecture planning',
      'Software implementation support',
      'User acceptance testing (UAT)',
      'Stakeholder engagement',
      'Project and product management',
      'Change management and user training',
      'Technology procurement and vendor evaluation',
    ],
    closingNote:
      'We bridge the gap between business needs and technical development, ensuring that technology investments align with organizational goals.',
  },
  {
    id: 'data-gis',
    num: '07',
    title: 'Data Analytics, GIS & Business Intelligence',
    icon: BarChart3,
    description:
      'We transform complex data into meaningful insights that support strategic planning, operational improvements, and informed decision-making.',
    items: [
      'Geographic Information Systems (GIS)',
      'Interactive mapping platforms',
      'Spatial analysis and visualization',
      'Custom dashboard development',
      'Business intelligence and reporting',
      'Data visualization',
      'Database management',
      'Performance monitoring and KPI tracking',
      'Demographic and socioeconomic analysis',
      'Data integration and migration',
      'Housing and land use data platforms',
    ],
    closingNote:
      'By combining technology with our planning and analytical expertise, we help organizations better understand their operations, communities, and opportunities for growth.',
  },
  {
    id: 'cloud-integration',
    num: '08',
    title: 'Cloud Solutions & System Integration',
    icon: Cloud,
    description:
      'We help organizations modernize their technology infrastructure and create connected digital environments that support efficiency, scalability, and long-term growth.',
    items: [
      'Cloud-based software development',
      'Cloud migration and modernization',
      'System architecture and infrastructure planning',
      'API development and integration',
      'Third-party software integrations',
      'Database migration',
      'Enterprise system integration',
      'Data security and access management',
      'Software performance optimization',
      'Ongoing system maintenance and support',
    ],
  },
];

export const industries: { label: string; icon: LucideIcon }[] = [
  { label: 'Municipalities and local governments', icon: Building2 },
  { label: 'State and federal agencies', icon: Landmark },
  { label: 'Housing authorities', icon: Home },
  { label: 'Regional planning organizations', icon: Map },
  { label: 'Community and economic development organizations', icon: TrendingUp },
  { label: 'Nonprofit organizations', icon: HeartHandshake },
  { label: 'Educational institutions', icon: GraduationCap },
  { label: 'Legal and professional service firms', icon: Scale },
  { label: 'Healthcare organizations', icon: Stethoscope },
  { label: 'Real estate and property management companies', icon: Building },
  { label: 'Construction and development firms', icon: HardHat },
  { label: 'Small and medium-sized businesses', icon: Store },
  { label: 'Startups and enterprise organizations', icon: Rocket },
];

export const devProcess = [
  {
    stepNum: '01',
    title: 'Discovery & Requirements Gathering',
    description:
      'We work with your team to understand your goals, operational challenges, existing technology, user needs, and functional requirements.',
  },
  {
    stepNum: '02',
    title: 'Strategy & System Architecture',
    description:
      'We develop a comprehensive project roadmap, establish technical requirements, and design a scalable system architecture.',
  },
  {
    stepNum: '03',
    title: 'UI/UX Design & Prototyping',
    description:
      'We create wireframes, interactive prototypes, and intuitive user interfaces that prioritize functionality, accessibility, and usability.',
  },
  {
    stepNum: '04',
    title: 'Software & Website Development',
    description:
      'Our development process brings your vision to life through front-end development, back-end engineering, database development, and system integrations.',
  },
  {
    stepNum: '05',
    title: 'Testing & Quality Assurance',
    description:
      'We evaluate functionality, performance, accessibility, security, and usability to ensure the solution meets established requirements.',
  },
  {
    stepNum: '06',
    title: 'Deployment & Implementation',
    description:
      'We launch the completed solution, coordinate system integrations, support data migration, and assist with the transition to the new platform.',
  },
  {
    stepNum: '07',
    title: 'Training, Maintenance & Continuous Improvement',
    description:
      'We provide documentation, user training, technical support, system updates, and ongoing enhancements to support long-term success.',
  },
];

export const whyChoose: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Technology Meets Industry Expertise',
    description:
      'We combine technical development capabilities with expertise in urban planning, housing, public administration, business analysis, and organizational strategy.',
    icon: Layers,
  },
  {
    title: 'Custom-Built Solutions',
    description:
      'We design and develop technology around your organization’s specific needs rather than forcing your operations into an existing software model.',
    icon: Wrench,
  },
  {
    title: 'Public & Private Sector Understanding',
    description:
      'Our multidisciplinary approach allows us to understand the unique challenges, requirements, and opportunities of both government agencies and private businesses.',
    icon: Handshake,
  },
  {
    title: 'End-to-End Development',
    description:
      'From initial discovery and software architecture to development, implementation, and ongoing maintenance, we support the entire technology lifecycle.',
    icon: RefreshCw,
  },
  {
    title: 'Accessibility & User-Centered Design',
    description:
      'We prioritize inclusive, intuitive, and accessible digital experiences that serve diverse users and communities.',
    icon: Accessibility,
  },
  {
    title: 'Scalable & Sustainable Technology',
    description:
      'We focus on building reliable, adaptable, and cost-effective solutions that support long-term organizational growth.',
    icon: Sprout,
  },
  {
    title: 'Collaborative Project Management',
    description:
      'We work closely with our clients throughout the development process, maintaining clear communication, transparency, and alignment with project objectives.',
    icon: Users,
  },
];

export const softwareCommitment = {
  paragraphs: [
    'At Baystate Planning & Consulting Group, we believe technology should simplify complexity, create opportunities, and improve the way organizations serve people.',
    'Whether we are building a custom software platform, modernizing a municipal website, developing a mobile application, or automating complex business processes, our goal is to deliver meaningful solutions that create lasting value.',
  ],
  closing:
    'We don’t just develop technology. We build solutions that connect people, organizations, and communities.',
};

export const softwareFinalCta = {
  heading: 'Let’s Build Your Next Digital Solution',
  paragraphs: [
    'Whether you have an initial concept, an existing platform that needs modernization, or a comprehensive digital transformation initiative, Baystate Planning & Consulting Group can help bring your vision to life.',
    'From concept to deployment, we are your partner in software development, website design, technology consulting, and digital innovation.',
  ],
  tagline: 'Build Smarter. Operate Better. Grow Further.',
  footnote: 'Serving public and private organizations nationwide.',
};
