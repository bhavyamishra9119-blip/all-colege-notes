import { getSectionMarkdown } from '../content/markdownLoader.js';

export const bcaITSubjectDetails = {
  id: 'sub-bca-it',
  program: 'BCA',
  semester: 1,
  year: '1st Year',
  name: 'Introduction to Information Technology',
  code: 'BCA-C104',
  credits: 4,
  instructor: 'Department of Computer Applications (BCA)',
  notesCount: '4 Units Comprehensive BCA Syllabus Notes & Solved Examples',
  rating: 5.0,
  description:
    'Complete BCA Introduction to IT syllabus: IT Definition, Components & Role; Internet Evolution, Internet/Intranet/Extranet, ISPs, PAN/LAN/MAN/WAN & Topologies; Web Browsers, Search & Meta-Search Engines, URL/DNS/IP/Modems, Telnet/FTP/HTTP/TCP-IP; E-Mail Architecture (MUA/MTA/MDA), MIME, Newsgroups/Mailing Lists/Chat, Secure Mail & SMTP/POP3/IMAP; CIA Security Triad, Attacks/Threats, Private vs Public Key Encryption, HTTPS, Digital Signatures, Firewalls & IDS.',
  banner: '/images/webtech.jpg'
};

const unitsMeta = [
  {
    unitNum: 1,
    title: 'IT Foundations, The Internet, Networks & Topologies',
    examWeightage: '20 - 25 Marks',
    readingTime: '35 mins',
    summary:
      'IT definition, characteristics, advantages/disadvantages, 5 components & sectoral roles; Internet evolution, terminology, Internet/Intranet/Extranet, ISPs, access modes, PAN/LAN/MAN/WAN & Bus/Star/Ring/Mesh/Tree/Hybrid topologies.',
    sections: [
      { sectionId: 'bca-it-u1-s1', title: '1. Introduction to IT (Components, Pros/Cons & Role)' },
      { sectionId: 'bca-it-u1-s2', title: '2. Internet, Intranet/Extranet, ISPs, Networks & Topologies' }
    ]
  },
  {
    unitNum: 2,
    title: 'World Wide Web, Search Engines, Addressing & Protocols',
    examWeightage: '20 - 25 Marks',
    readingTime: '35 mins',
    summary:
      'Web Browsers, Directories, Search Engines vs Meta Search Engines, search strategies & crawling/indexing/ranking; URLs, Domain Names, DNS, IPv4/IPv6, Modems & types, Telnet, FTP, HTTP & TCP/IP 4-layer stack.',
    sections: [
      { sectionId: 'bca-it-u2-s1', title: '1. Web Browsers, Search & Meta-Search Engines & Strategies' },
      { sectionId: 'bca-it-u2-s2', title: '2. URL, Domain, DNS, IP, Modems & Telnet/FTP/HTTP/TCP-IP' }
    ]
  },
  {
    unitNum: 3,
    title: 'Electronic Mail Architecture, MIME, Communities & SMTP',
    examWeightage: '20 - 25 Marks',
    readingTime: '35 mins',
    summary:
      'E-mail advantages/disadvantages, User IDs/passwords, message headers (To/Cc/Bcc), mailer features, MUA/MTA/MDA workflow & management; MIME types, Newsgroups, Mailing Lists, Chat Rooms, Secure-mails & SMTP/POP3/IMAP.',
    sections: [
      { sectionId: 'bca-it-u3-s1', title: '1. E-Mail Structure, Headers, MUA-MTA-MDA & Management' },
      { sectionId: 'bca-it-u3-s2', title: '2. MIME Types, Newsgroups, Mailing Lists, Chat & Secure Mail' }
    ]
  },
  {
    unitNum: 4,
    title: 'Privacy, Cyber Security, Encryption, Firewalls & IDS',
    examWeightage: '20 - 25 Marks',
    readingTime: '35 mins',
    summary:
      'Privacy & CIA Principles (Confidentiality, Integrity, Availability), Passive vs Active attacks, Malware threats; Symmetric vs Asymmetric Encryption, HTTP vs HTTPS, Digital Signatures, Firewalls & Intrusion Detection Systems (NIDS/HIDS).',
    sections: [
      { sectionId: 'bca-it-u4-s1', title: '1. Privacy, CIA Triad, Attacks (Passive/Active) & Threats' },
      { sectionId: 'bca-it-u4-s2', title: '2. Encryption, HTTPS, Digital Signatures, Firewalls & IDS' }
    ]
  }
];

export const bcaITUnitsData = unitsMeta.map((u) => ({
  ...u,
  sections: u.sections.map((s) => ({
    ...s,
    content: getSectionMarkdown('bca-it', s.sectionId)
  }))
}));
