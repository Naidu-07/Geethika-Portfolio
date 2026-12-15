export const EXPERIENCE_CARDS = [
  {
    id: 'women-safety-wing',
    chapter: '01',
    theme: 'ivory',
    categoryLabel: 'INTERNSHIP',
    iconName: 'shield',
    organization: 'Women Safety Wing',
    subOrganization: 'Telangana Police — Lakdikapool Office',
    role: 'Cybersecurity Awareness Intern',
    metaBadge: '1-Month Internship',
    responsibilities: [
      'Delivered a cybersecurity awareness session at Government Nursing College, Nalgonda.',
      "Supported SHE Cyber Labs outreach on women's digital safety and online fraud.",
      'Prepared educational content on phishing, password security and cybercrime reporting.',
      'Coordinated awareness activities with police officers and educational institutions.',
      'Handled audience Q&A and documented session feedback.',
    ],
    skills: [
      'Digital Safety',
      'Cyber Hygiene',
      'Fraud Awareness',
      'Community Outreach',
    ],
    mediaType: 'single',
    image: {
      src: '/images/session-nursing.webp',
      alt: 'Cybersecurity awareness session at Government Nursing College, Nalgonda during Women Safety Wing internship',
      caption: 'Government Nursing College, Nalgonda · Women Safety Wing Outreach',
    },
  },
  {
    id: 's-tree-cyber-vikas',
    chapter: '02',
    theme: 'forest',
    categoryLabel: 'LEADERSHIP',
    iconName: 'network',
    organization: 'S-Tree Cyber Vikas',
    role: 'Founder & Cyber Awareness Lead',
    metaBadge: 'Student-Led Cybersecurity Initiative',
    responsibilities: [
      'Founded a student-led cybersecurity awareness initiative for schools and colleges.',
      'Designed educational content covering phishing, online safety and responsible digital behaviour.',
      'Coordinated with educational institutions to organize and deliver awareness sessions.',
      'Promoted cybersecurity education and responsible digital practices.',
    ],
    skills: [
      'Leadership',
      'Cyber Education',
      'Public Speaking',
      'Digital Awareness',
    ],
    mediaType: 'single',
    image: {
      src: '/images/s-tree-logo.webp',
      alt: 'S-Tree Cyber Vikas official logo — Your pathway to cybersafety',
      caption: 'S-Tree Cyber Vikas · Your Pathway to Cybersafety',
      isLogo: true,
    },
  },
  {
    id: 'community-impact-sessions',
    chapter: '03',
    theme: 'sage',
    categoryLabel: 'COMMUNITY IMPACT',
    iconName: 'users',
    organization: 'School & College Awareness Sessions',
    stats: [
      {
        target: 600,
        suffix: '+',
        padZero: false,
        initialDisplay: '400+',
        label: 'Students Reached',
      },
      {
        target: 5,
        suffix: '',
        padZero: true,
        initialDisplay: '05',
        label: 'Institutions Engaged',
      },
    ],
    institutions: [
      {
        name: "Rao's International School  - Jeedimetla",
        subtitle: 'Cyber Security Awareness — School Session',
        topic:
        'Conducted an awareness session on responsible internet usage, identifying fake news, and practising safe digital habits.',
      },
      {
        name: 'Sri Krishna Progressive School, Koti, Hyderabad',
        subtitle: 'Cyber Security Awareness — School Session',
        topic:
        'Session on misinformation, forwards, safe online behaviour, and cyber hygiene for school students.',
      },
      {
        name: 'Government Nursing College, Nalgonda',
        subtitle: 'During Women Safety Wing Internship',
        topic:
          'Delivered a cybersecurity awareness session to nursing students on digital safety, online fraud, and safe reporting.',
      },
      {
        name: 'Narsimha Reddy Engineering College — 3rd-Year Cyber Security Students',
        subtitle: 'Peer Session — College Awareness',
        topic:
          'Interactive session with 3rd-year Cyber Security peers on practical cyber hygiene, mobile safety, and threat awareness.',
      },
      {
        name: 'Sanskar Innovative School, Medchal, Hyderabad',
        subtitle: "'Cyber Safety Begins with You' — School Session",
        topic:
          'Awareness talk on digital safety, online behaviour, and fraud awareness for middle and high school students.',
        hiddenByDefault: true,
      },
    ],
    mediaType: 'collage',
    collage: [
      {
        src: '/images/session-identity-misuse.webp',
        alt: 'Geethika Challa leading a student cybersecurity awareness session',
      },
      {
        src: '/images/session-srikrishna-2.webp',
        alt: 'Cybersecurity awareness session at Sri Krishna Progressive School, Koti',
      },
      {
        src: '/images/session-sanskar-2.webp',
        alt: 'Cybersecurity awareness session at Sanskar Innovative School, Medchal',
      },
      {
        src: '/images/session-nursing.webp',
        alt: 'Cybersecurity awareness session at Government Nursing College, Nalgonda',
      },
    ],
  },
];
