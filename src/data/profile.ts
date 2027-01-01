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
