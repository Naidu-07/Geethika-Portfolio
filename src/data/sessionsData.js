/**
 * External destination for the "More Details" CTA under Recent Sessions.
 * Replace with your external webpage URL when ready.
 */
export const SESSIONS_MORE_DETAILS_URL = 'https://example.com';

/**
 * 7-column staggered asymmetric mosaic data matching the Recent Sessions editorial grid.
 * Columns contain 2 stacked tiles each (14 total) showcasing outreach photographs.
 */
export const SESSION_COLUMNS = [
  {
    id: 'col-1',
    offsetDesktop: 44,
    items: [
      {
        id: 'session-01',
        src: '/images/session-nursing.webp',
        alt: 'Geethika delivering a cybersecurity awareness session at Government Nursing College, Nalgonda',
        title: 'Government Nursing College, Nalgonda',
        subtitle: 'Women Safety Wing Outreach · Cyber Hygiene & Reporting',
        aspect: '1.22 / 1',
      },
      {
        id: 'session-02',
        src: '/images/session-srikrishna-felicitation.webp',
        alt: 'Outreach team holding appreciation mementos and roses on stage at Sri Krishna Progressive School',
        title: 'Sri Krishna Progressive School, Koti',
        subtitle: 'Women Safety Wing · Session Felicitation',
        aspect: '0.84 / 1',
        objectPosition: 'center 25%',
      },
    ],
  },
  {
    id: 'col-2',
    offsetDesktop: 0,
    items: [
      {
        id: 'session-03',
        src: '/images/session-identity-misuse.webp',
        alt: 'Geethika presenting on fake accounts and identity misuse to school students',
        title: 'School Cyber Safety Session',
        subtitle: 'Fake Accounts & Identity Misuse · Interactive Talk',
        aspect: '1.52 / 1',
        objectPosition: 'center 30%',
      },
      {
        id: 'session-04',
        src: '/images/session-srikrishna-2.webp',
        alt: 'Students engaged during the Sri Krishna Progressive School cyber awareness session',
        title: 'Sri Krishna Progressive School, Koti',
        subtitle: 'S-Tree Cyber Vikas · Interactive Q&A',
        aspect: '0.78 / 1',
      },
    ],
  },
  {
    id: 'col-3',
    offsetDesktop: 34,
    items: [
      {
        id: 'session-05',
        src: '/images/session-sanskar-2.webp',
        alt: 'Students participating in the Sanskar Innovative School Medchal session',
        title: 'Sanskar Innovative School, Medchal',
        subtitle: 'Cyber Safety Begins with You',
        aspect: '0.96 / 1',
      },
      {
        id: 'session-06',
        src: '/images/session-srikrishna-team.webp',
        alt: 'Outreach speakers standing on stage with a student at Sri Krishna Progressive School',
        title: 'Sri Krishna Progressive School, Koti',
        subtitle: 'Women Safety Wing & S-Tree Team',
        aspect: '1.16 / 1',
        objectPosition: 'center 22%',
      },
    ],
  },
  {
    id: 'col-4',
    offsetDesktop: 108,
    items: [
      {
        id: 'session-07',
        src: '/images/session-outreach-2.webp',
        alt: 'Geethika presenting cybersecurity concepts to students during outreach',
        title: 'Student Cyber Awareness Drive',
        subtitle: 'Phishing & Online Fraud Prevention',
        aspect: '1.55 / 1',
      },
      {
        id: 'session-08',
        src: '/images/session-student-qa.webp',
        alt: 'Students raising their hands enthusiastically during a school cybersecurity Q&A session',
        title: 'Interactive Student Cyber Q&A',
        subtitle: 'Youth Cyber Resilience · Hands-On Participation',
        aspect: '0.78 / 1',
        objectPosition: 'center 42%',
      },
    ],
  },
  {
    id: 'col-5',
    offsetDesktop: 0,
    items: [
      {
        id: 'session-09',
        src: '/images/session-srikrishna-stage.webp',
        alt: 'Geethika speaking with a student on stage while a teammate assists with slides at Sri Krishna Progressive School',
        title: 'Sri Krishna Progressive School, Koti',
        subtitle: 'Student Dialogue & Live Demo',
        aspect: '1.35 / 1',
        objectPosition: 'center 30%',
      },
      {
        id: 'session-10',
        src: '/images/session-nrec.webp',
        alt: 'Peer cybersecurity awareness session at Narsimha Reddy Engineering College',
        title: 'Narsimha Reddy Engineering College',
        subtitle: 'Third-Year Cybersecurity Peer Session',
        aspect: '0.8 / 1',
      },
    ],
  },
  {
    id: 'col-6',
    offsetDesktop: 28,
    items: [
      {
        id: 'session-11',
        src: '/images/session-srikrishna.webp',
        alt: 'Awareness talk on misinformation and responsible online behaviour at Sri Krishna Progressive School',
        title: 'Sri Krishna Progressive School',
        subtitle: 'Misinformation & Responsible Digital Behaviour',
        aspect: '0.94 / 1',
      },
      {
        id: 'session-12',
        src: '/images/session-sanskar-team.webp',
        alt: 'Outreach team standing in front of the Sanskar Innovative School entrance sculpture',
        title: 'Sanskar Innovative School, Medchal',
        subtitle: 'S-Tree Cyber Vikas Outreach Team',
        aspect: '0.86 / 1',
        objectPosition: 'center 72%',
      },
    ],
  },
  {
    id: 'col-7',
    offsetDesktop: 0,
    items: [
      {
        id: 'session-13',
        src: '/images/session-sanskar.webp',
        alt: 'Students attending Cyber Safety Begins with You workshop at Sanskar Innovative School',
        title: 'Sanskar Innovative School',
        subtitle: 'Foundational Online Safety Workshop',
        aspect: '0.68 / 1',
      },
      {
        id: 'session-14',
        src: '/images/session-srikrishna-group.webp',
        alt: 'Outreach speakers posing on stage with Sri Krishna Progressive School student representatives',
        title: 'Sri Krishna Progressive School, Koti',
        subtitle: 'Student Ambassadors & Outreach Team',
        aspect: '1.06 / 1',
        objectPosition: 'center 25%',
      },
    ],
  },
];

export const ALL_SESSIONS = SESSION_COLUMNS.flatMap((col) => col.items);
