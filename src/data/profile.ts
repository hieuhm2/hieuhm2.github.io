export const profile = {
  name: 'Minh Hieu Huynh',
  title: 'Backend Engineer & M.Sc. Student in Computer Science',
  university: 'University of Science, VNU-HCM',
  universityUrl: 'https://www.hcmus.edu.vn',
  photo: '/profile.jpg',
  socialLinks: [
    { icon: 'email', label: 'Email', url: 'mailto:uit.huynhminhhieu@gmail.com' },
    { icon: 'github', label: 'GitHub', url: 'https://github.com/hieuhm2' },
    { icon: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/hieuhm2/' },
    { icon: 'document', label: 'CV', url: '/cv.pdf' },
  ] as const,
} as const;

export const interests = [
  'Information Retrieval',
  'Question Answering for Vietnamese Legal Text',
  'Multimodal Retrieval',
  'Event-Driven and Distributed Systems',
];

export const education = [
  {
    degree: 'M.Sc. in Computer Science, 2026 – Present (direct admission)',
    institution: 'University of Science, VNU-HCM',
  },
  {
    degree: 'B.Sc. in Information Technology, 2022 – 2026 (GPA 9.18/10, top 3 of major)',
    institution: 'University of Information Technology, VNU-HCM',
  },
];
