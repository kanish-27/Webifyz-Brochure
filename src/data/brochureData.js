export const BROCHURE_META = {
  companyName: 'WEBIFYZ',
  documentTitle: 'WEBIFYZ — Company Brochure',
  edition: 'Official 13-Page Corporate Brochure',
  footerTagline: 'Technology That Moves Business Forward.',
  defaultPdfPath: '/brochure/company-brochure.pdf',
  logoMark: '/assets/webifyz-mark.png',
  fullLogo: '/assets/webifyz-logo.png',
  contact: {
    phone: '+91 7708750455',
    email: 'webifyzsol@gmail.com',
    website: 'www.webifyz.com',
    websiteUrl: 'https://www.webifyz.com',
    location: 'Coimbatore, Tamil Nadu, India',
  },
};

export const BROCHURE_PAGES = [
  {
    id: 'cover',
    pageNumber: 1,
    navLabel: 'Cover',
    headerSection: 'WEBIFYZ',
    title: 'BUILDING DIGITAL SOLUTIONS FOR MODERN BUSINESSES',
    subTag: 'SCALE | BUILD',
    intro:
      'We design, develop and deliver scalable, reliable and user-centric technology solutions that create real business impact.',
    heroStrips: [
      { src: '/assets/hero-code.png', alt: 'Custom software development code' },
      { src: '/assets/hero-cloud.png', alt: 'Cloud and DevOps infrastructure' },
      { src: '/assets/hero-building.png', alt: 'Enterprise architecture' },
      { src: '/assets/hero-handshake.png', alt: 'Consulting and support partnership' },
    ],
    pillars: [
      { id: 'dev', label: 'Custom Development', targetPage: 5 },
      { id: 'cloud', label: 'Cloud & DevOps', targetPage: 5 },
      { id: 'enterprise', label: 'Enterprise Solutions', targetPage: 5 },
      { id: 'consulting', label: 'Consulting & Support', targetPage: 3 },
    ],
  },
  {
    id: 'about',
    pageNumber: 2,
    navLabel: 'About Webifyz',
    headerSection: 'ABOUT WEBIFYZ',
    title: 'TURNING IDEAS INTO INTELLIGENT DIGITAL SOLUTIONS',
    paragraphs: [
      'WEBIFYZ is an emerging software solutions and technology company focused on developing practical, reliable and scalable digital applications for businesses and institutions.',
      'We believe technology should solve real problems, simplify everyday operations and create opportunities for growth. Our focus is to understand the unique challenges faced by organisations and transform their requirements into effective digital solutions, from business management applications to institutional workflow systems that make everyday work smarter, faster and more efficient.',
      'We work across multiple domains, including education, hospitality, enterprise applications, custom software development and cloud-based solutions.',
    ],
    whyWeBuild: {
      eyebrow: 'WHY WE BUILD',
      headline: 'Successful technology is not just about writing code.',
      body: 'It is about understanding people, improving processes and delivering solutions that create meaningful value.',
    },
    coreFocus: [
      { num: '01', label: 'Custom Software Development', icon: 'code' },
      { num: '02', label: 'Education Technology Solutions', icon: 'graduation' },
      { num: '03', label: 'Hospitality Management Systems', icon: 'utensils' },
      { num: '04', label: 'Enterprise Applications', icon: 'briefcase' },
      { num: '05', label: 'Workflow Automation', icon: 'workflow' },
      { num: '06', label: 'Cloud-Based Applications', icon: 'cloud' },
      { num: '07', label: 'Application Deployment & Maintenance', icon: 'settings' },
    ],
    quoteBanner:
      'It is about understanding people, improving processes and delivering value.',
  },
  {
    id: 'vision-mission',
    pageNumber: 3,
    navLabel: 'Vision, Mission & Values',
    headerSection: 'VISION, MISSION & VALUES',
    title: 'WHAT DRIVES US',
    vision: {
      label: 'OUR VISION',
      lead: 'To become a trusted technology partner for organisations by delivering innovative, reliable and intelligent software solutions that contribute to their growth and digital transformation.',
      sub: 'We envision a future where businesses and institutions can use technology to simplify complex processes, improve productivity and make better decisions.',
    },
    mission: {
      label: 'OUR MISSION',
      lead: 'To understand real-world business and institutional challenges and transform them into practical software solutions that improve operational efficiency, simplify workflows and support informed decision-making.',
      sub: 'We are committed to developing user-focused applications, maintaining quality and building long-term relationships through transparency, innovation and dependable service.',
    },
    coreValues: [
      {
        num: '1',
        title: 'Innovation',
        description:
          'Continuously exploring better ways to solve problems through technology.',
        icon: 'lightbulb',
      },
      {
        num: '2',
        title: 'Reliability',
        description:
          'Building dependable solutions with attention to quality, security and performance.',
        icon: 'shield',
      },
      {
        num: '3',
        title: 'Client-Centric Thinking',
        description:
          'Understanding client requirements before designing and developing solutions.',
        icon: 'user',
      },
      {
        num: '4',
        title: 'Transparency',
        description:
          'Maintaining clear communication and realistic expectations throughout every project.',
        icon: 'eye',
      },
      {
        num: '5',
        title: 'Continuous Improvement',
        description:
          'Learning, adapting and improving our solutions as technology and client needs evolve.',
        icon: 'trending',
      },
      {
        num: '6',
        title: 'Ownership',
        description:
          'Taking responsibility for the quality, development and delivery of our work.',
        icon: 'flag',
      },
    ],
  },
  {
    id: 'approach',
    pageNumber: 4,
    navLabel: 'Our Approach',
    headerSection: 'OUR APPROACH',
    title: 'FROM UNDERSTANDING PROBLEMS TO DELIVERING SOLUTIONS',
    intro:
      'Successful software begins with understanding the people and processes that use it. Our approach focuses on collaboration, clarity, quality and continuous improvement.',
    steps: [
      {
        num: '01',
        title: 'UNDERSTAND',
        description:
          'We interact with the client to understand their organisation, current processes, challenges and expectations.',
        tone: 'navy',
      },
      {
        num: '02',
        title: 'ANALYSE',
        description:
          'We study the requirements, identify workflow gaps and determine the most suitable technical approach.',
        tone: 'teal',
      },
      {
        num: '03',
        title: 'DESIGN',
        description:
          'We plan the application structure, user experience, database design and system workflows.',
        tone: 'navy',
      },
      {
        num: '04',
        title: 'DEVELOP',
        description:
          'We build the solution using suitable technologies and modular development practices.',
        tone: 'teal',
      },
      {
        num: '05',
        title: 'TEST & VALIDATE',
        description:
          'We test the application, validate important workflows and address issues before deployment.',
        tone: 'navy',
      },
      {
        num: '06',
        title: 'DEPLOY',
        description:
          'We configure the required environment and deploy the application for practical use.',
        tone: 'teal',
      },
      {
        num: '07',
        title: 'MAINTAIN & IMPROVE',
        description:
          'We provide ongoing improvements, troubleshooting and technical support based on the agreed scope.',
        tone: 'navy',
      },
    ],
    philosophy: {
      eyebrow: 'OUR DEVELOPMENT PHILOSOPHY',
      points: [
        'Understand before developing.',
        'Build around real requirements.',
        'Prioritise usability and reliability.',
        'Keep communication transparent.',
        'Deliver with quality and accountability.',
        'Improve continuously.',
      ],
    },
  },
  {
    id: 'solutions-1',
    pageNumber: 5,
    navLabel: 'Industry Solutions',
    headerSection: 'SOLUTIONS & SERVICES',
    title: 'TECHNOLOGY SOLUTIONS ACROSS INDUSTRIES',
    intro:
      'WEBIFYZ provides software development and technology services designed to support the operational and digital needs of different organisations.',
    education: {
      code: 'A',
      category: 'EDUCATION TECHNOLOGY SOLUTIONS',
      heading: 'Simplifying institutional operations',
      description:
        'We develop digital solutions to help educational institutions streamline administrative and academic operations. Potential solutions include:',
      bullets: [
        'Staff and faculty management',
        'Staff attendance management',
        'Leave application and approval workflows',
        'On-Duty (OD) application and tracking',
        'Department and HOD-level workflows',
        'Faculty workload management',
        'Principal and management approval processes',
        'Institutional dashboards and reports',
        'Role-based access and notifications',
      ],
      objective:
        'Our objective is to help institutions reduce manual administrative work and improve coordination between departments.',
    },
    hospitality: {
      code: 'B',
      category: 'HOSPITALITY MANAGEMENT SOLUTIONS',
      heading: 'Making hospitality operations smarter',
      description:
        'We build software to simplify restaurant, club and hospitality operations through integrated management applications. Our solutions can support:',
      bullets: [
        'Kitchen Order Ticket (KOT) workflows',
        'Billing and receipt generation',
        'Supplier commission management',
        'Employee attendance',
        'Payroll and salary management',
        'Cash advance tracking',
        'Sales dashboards and reports',
        'Operational workflow management',
      ],
    },
  },
  {
    id: 'solutions-2',
    pageNumber: 6,
    navLabel: 'Business Services',
    headerSection: 'SOLUTIONS & SERVICES',
    title: 'BUILT AROUND YOUR BUSINESS',
    enterprise: {
      code: 'C',
      category: 'ENTERPRISE & BUSINESS APPLICATIONS',
      heading: 'Digitising business processes',
      description:
        'We help organisations improve internal operations through customised software applications. Our services include:',
      bullets: [
        'Custom business applications',
        'Employee and administrative portals',
        'Role-based dashboards',
        'Workflow automation',
        'Data management systems',
        'API development and integrations',
        'Business reporting applications',
      ],
    },
    customSoftware: {
      code: 'D',
      category: 'CUSTOM SOFTWARE',
      heading: 'CUSTOM SOFTWARE DEVELOPMENT',
      description:
        'Every organisation has unique requirements. We develop applications based on specific business needs, with a focus on usability, maintainability and scalability.',
      badges: ['Usability', 'Maintainability', 'Scalability'],
    },
    cloudServices: {
      code: 'E',
      category: 'CLOUD & APPLICATION SERVICES',
      heading: 'CLOUD & APPLICATION SERVICES',
      description:
        'We support the deployment and operation of modern applications through:',
      bullets: [
        'Cloud application deployment',
        'Database configuration and management',
        'Application hosting',
        'Deployment and troubleshooting',
        'Application maintenance and support',
      ],
    },
  },
  {
    id: 'project-ms-academy',
    pageNumber: 7,
    navLabel: 'MS Academy',
    headerSection: 'PROJECT EXPERIENCE',
    eyebrow: 'PROJECT EXPERIENCE',
    title: 'MS ACADEMY',
    subtitle: 'Education-focused web application',
    meta: [
      { label: 'INDUSTRY', value: 'Education' },
      { label: 'APPLICATION TYPE', value: 'Web Application' },
      { label: 'DEPLOYMENT', value: 'Firebase Hosting' },
      { label: 'DATABASE', value: 'Cloud Firestore' },
    ],
    summary:
      'MS Academy is an education-focused web application developed to support digital activities within the education domain. Through this project, we gained practical experience in developing and deploying a web-based education platform and managing its cloud infrastructure.',
    capabilities: [
      {
        num: '1',
        title: 'Web Application Development',
        detail: 'Developing and maintaining an education-oriented web application.',
        icon: 'code',
      },
      {
        num: '2',
        title: 'Cloud Deployment',
        detail: 'Configuring and deploying the application through Firebase Hosting.',
        icon: 'cloud',
      },
      {
        num: '3',
        title: 'Database Integration',
        detail: 'Using Firebase Cloud Firestore for cloud-based data management.',
        icon: 'database',
      },
      {
        num: '4',
        title: 'Application Management',
        detail:
          'Working with application updates, cloud infrastructure and database access patterns.',
        icon: 'settings',
      },
      {
        num: '5',
        title: 'Cloud Usage Awareness',
        detail:
          'Understanding database reads, application usage and cloud resource consumption.',
        icon: 'chart',
      },
    ],
    techUsed: ['Firebase Hosting', 'Cloud Firestore', 'Web Technologies'],
  },
  {
    id: 'project-cosmo-club',
    pageNumber: 8,
    navLabel: 'Udumalai Cosmo Club',
    headerSection: 'PROJECT EXPERIENCE',
    eyebrow: 'PROJECT EXPERIENCE',
    title: 'UDUMALAI COSMO CLUB',
    subtitle: 'Hospitality management system',
    meta: [
      { label: 'INDUSTRY', value: 'Hospitality' },
      { label: 'APPLICATION TYPE', value: 'Operational Management Application' },
    ],
    summary:
      'We developed a hospitality management application for Udumalai Cosmo Club to support important operational activities through a digital platform, bringing key operational workflows and management information together in one system.',
    modules: [
      {
        num: '01',
        title: 'KITCHEN ORDER TICKET MANAGEMENT',
        items: [
          'KOT generation',
          'KOT printing workflow',
          'Digital handling of order-related operations',
        ],
      },
      {
        num: '02',
        title: 'SUPPLIER COMMISSION MANAGEMENT',
        items: [
          'Supplier commission calculations',
          'Commission tracking and management',
        ],
      },
      {
        num: '03',
        title: 'EMPLOYEE MANAGEMENT',
        items: [
          'Employee attendance management',
          'Payroll and salary management',
          'Cash advance tracking',
        ],
      },
      {
        num: '04',
        title: 'SALES DASHBOARD',
        items: [
          'Month-to-date (MTD) sales overview',
          'Average bill value indicators',
          'Weekly sales charts',
          'Management-oriented sales information',
        ],
      },
      {
        num: '05',
        title: 'RECEIPT & PRINTING',
        items: ['PDF receipt generation', 'KOT printing support'],
      },
    ],
    techStack: [
      'React.js',
      'Node.js',
      'Express.js',
      'Firebase Firestore',
      'SQLite',
      'Vite',
      'PWA',
    ],
    implementationExperience: [
      'Developing operational management applications',
      'Building frontend and backend components',
      'Implementing database-driven workflows',
      'Working with SQLite and migrating data functionality to Firestore',
      'Creating dashboards and reports',
      'Supporting printing and PDF generation',
      'Deploying and maintaining an application used in operational workflows',
    ],
    demonstrates:
      'We can understand hospitality operations and translate them into practical software modules, building integrated applications that bring multiple operational functions into one centralised system.',
  },
  {
    id: 'proposed-staff-erp',
    pageNumber: 9,
    navLabel: 'Proposed Staff ERP',
    headerSection: 'PROPOSED SOLUTION',
    eyebrow: 'PROPOSED SOLUTION',
    statusBadge: 'IN PLANNING',
    title: 'STAFF ERP & WORKFLOW MANAGEMENT SYSTEM',
    summary:
      'Bringing institutional staff operations into one digital platform. WEBIFYZ is planning to develop a Staff ERP and Workflow Management System that simplifies staff-related administrative activities in educational institutions, bringing important workflows into a centralised platform to improve coordination, transparency and administrative efficiency.',
    flowSteps: [
      { role: 'Staff', action: 'Applies online' },
      { role: 'HOD', action: 'Reviews' },
      { role: 'Principal', action: 'Final approval' },
      { role: 'Status tracked', action: 'Staff notified' },
    ],
    modules: [
      {
        num: '01',
        title: 'STAFF INFORMATION MANAGEMENT',
        items: [
          'Staff profiles',
          'Department and designation information',
          'Centralised staff directory',
        ],
      },
      {
        num: '02',
        title: 'STAFF ATTENDANCE MANAGEMENT',
        items: [
          'Attendance records',
          'Attendance summaries',
          'Department-level attendance views',
        ],
      },
      {
        num: '03',
        title: 'LEAVE MANAGEMENT',
        items: [
          'Online leave applications',
          'Approval and rejection workflows',
          'Leave history and tracking',
        ],
      },
      {
        num: '04',
        title: 'ON-DUTY (OD) MANAGEMENT',
        items: [
          'OD application submission',
          'Approval tracking',
          'OD history and records',
        ],
      },
      {
        num: '05',
        title: 'APPROVAL WORKFLOW MANAGEMENT',
        items: [
          'Configurable approval hierarchy',
          'Staff-to-HOD approval flow',
          'Principal or authorised management approval',
          'Application status tracking',
        ],
      },
      {
        num: '06',
        title: 'FACULTY WORKLOAD MANAGEMENT',
        items: [
          'Faculty workload allocation',
          'Workload summaries',
          'Department-level views',
        ],
      },
      {
        num: '07',
        title: 'MANAGEMENT DASHBOARD',
        items: [
          'Staff-related summaries',
          'Pending approvals',
          'Attendance and leave reports',
          'Institutional overview',
        ],
      },
    ],
    implementationApproach:
      "We will first understand the institution's processes, approval hierarchy, reporting requirements and technical environment, then prepare a customised proposal and develop the system to those requirements.",
    goal: 'to help educational institutions reduce paperwork, simplify approval processes, improve administrative visibility and make staff-related information easier to manage.',
    disclaimer:
      'This is a proposed product, not a completed or deployed system. Final modules, integrations and scope will be confirmed through institutional discussions.',
  },
  {
    id: 'technology',
    pageNumber: 10,
    navLabel: 'Technology & Delivery',
    headerSection: 'TECHNOLOGY & DELIVERY',
    title: 'BUILDING WITH THE RIGHT TECHNOLOGIES',
    intro:
      'We believe technology should be selected based on the problem it needs to solve. Our project experience includes modern application development technologies, databases and cloud platforms.',
    categories: [
      {
        label: 'FRONTEND DEVELOPMENT',
        tone: 'navy',
        items: ['React.js', 'Vite', 'Progressive Web Apps'],
      },
      {
        label: 'BACKEND DEVELOPMENT',
        tone: 'teal',
        items: ['Node.js', 'Express.js'],
      },
      {
        label: 'DATABASE TECHNOLOGIES',
        tone: 'navy',
        items: ['Firebase Cloud Firestore', 'SQLite'],
      },
      {
        label: 'CLOUD & DEPLOYMENT',
        tone: 'teal',
        items: ['Firebase Hosting', 'Cloud-based deployment'],
      },
    ],
    technicalFocus: [
      'Responsive web applications',
      'Database-driven systems',
      'Role-based application workflows',
      'Dashboards and reporting',
      'Cloud deployment',
      'Application maintenance',
      'Customised software development',
    ],
    commitments: [
      {
        title: 'PRACTICAL',
        detail: 'Designed around actual operational requirements.',
      },
      {
        title: 'RELIABLE',
        detail: 'Developed with attention to quality and stability.',
      },
      {
        title: 'USER-FRIENDLY',
        detail: 'Built to make everyday tasks easier.',
      },
      {
        title: 'MAINTAINABLE',
        detail: 'Structured to support future improvements.',
      },
      {
        title: 'SCALABLE',
        detail: "Planned with the organisation's future needs in mind.",
      },
    ],
    footnote:
      "Technology choices and implementation scope are finalised according to each project's requirements.",
  },
  {
    id: 'why-webifyz',
    pageNumber: 11,
    navLabel: 'Why Choose Webifyz',
    headerSection: 'WHY CHOOSE WEBIFYZ?',
    title: 'YOUR TECHNOLOGY PARTNER FOR THE NEXT STEP FORWARD',
    intro:
      'Choosing the right software development partner is important for every organisation. At WEBIFYZ, we focus on understanding requirements, building practical applications and establishing long-term client relationships.',
    reasons: [
      {
        num: '01',
        accent: 'gold',
        title: 'PRACTICAL PROJECT EXPERIENCE',
        description:
          'Our experience includes developing an education-focused web platform and a hospitality management application with multiple operational modules.',
      },
      {
        num: '02',
        accent: 'teal',
        title: 'REQUIREMENT-DRIVEN DEVELOPMENT',
        description:
          'We focus on understanding how your organisation works before proposing a software solution.',
      },
      {
        num: '03',
        accent: 'gold',
        title: 'CUSTOMISED SOLUTIONS',
        description:
          'We develop systems around your workflows instead of forcing your organisation to adapt to unsuitable software.',
      },
      {
        num: '04',
        accent: 'teal',
        title: 'TRANSPARENT COMMUNICATION',
        description:
          'We value clear discussions, realistic commitments and regular project updates.',
      },
      {
        num: '05',
        accent: 'gold',
        title: 'MODERN TECHNOLOGY',
        description:
          'We work with modern application development frameworks, databases and cloud technologies.',
      },
      {
        num: '06',
        accent: 'teal',
        title: 'LONG-TERM PARTNERSHIP',
        description:
          'Our objective is to build lasting relationships through reliable development, maintenance and continuous improvement.',
      },
    ],
    closingBanner: {
      eyebrow: 'MORE THAN SOFTWARE DEVELOPMENT',
      body: 'We aim to become a technology partner who understands your challenges, supports your digital journey and grows alongside your organisation.',
    },
  },
  {
    id: 'founders',
    pageNumber: 12,
    navLabel: 'Meet Our Founders',
    headerSection: 'MEET OUR FOUNDERS',
    title: 'THE PEOPLE BEHIND THE VISION',
    subtitle: 'Four founders. One vision. A commitment to innovation.',
    intro:
      'WEBIFYZ is founded on a shared ambition to build technology that creates practical value for businesses and institutions. We believe software should do more than automate tasks: it should simplify operations, empower people, improve decision-making and create opportunities for growth.',
    founders: [
      {
        name: 'Kanish Krishna J P',
        role: 'Software Engineer',
        photo: '/assets/founder-kanish.png',
        bio: 'Focused on software engineering, application architecture and developing practical solutions for business needs.',
      },
      {
        name: 'MathiYazhini S',
        role: 'Project Manager',
        photo: '/assets/founder-mathiyazhini.png',
        bio: 'Focused on software development, quality improvement and building reliable solutions for business requirements.',
      },
      {
        name: 'Kirith Malini D S',
        role: 'Business Analyst',
        photo: '/assets/founder-kirith.png',
        bio: 'Focused on product development, collaborative problem-solving and creating effective digital solutions for businesses.',
      },
      {
        name: 'Pragadeesh A S',
        role: 'Technology Specialist',
        photo: '/assets/founder-pragadeesh.png',
        bio: 'Focused on technology development, innovative thinking and delivering practical solutions for business challenges.',
      },
    ],
    sharedValues: [
      'A Commitment to Quality',
      'A Shared Vision',
      'A Collaborative Spirit',
      'A Long-Term Perspective',
    ],
    promise: {
      eyebrow: 'OUR PROMISE',
      body: 'We are not just building software applications. We are building a company around the belief that the right technology, developed with the right understanding, can make a real difference.',
    },
  },
  {
    id: 'contact',
    pageNumber: 13,
    navLabel: 'Partner With Us',
    headerSection: 'PARTNER WITH US',
    title: 'Partner With Us',
    subtitle: "Let's build innovative, scalable and future-ready digital solutions together",
    buildingImage: '/assets/contact-building.png',
  },
];
