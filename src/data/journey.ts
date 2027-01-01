export interface JourneyItem {
  month: string;
  type: 'Work' | 'Research' | 'Project' | 'Education';
  text: string;
  url?: string; // trang chi tiết, để trống nếu không có
}

// Mới nhất lên đầu
export const journey: { year: string; items: JourneyItem[] }[] = [
  {
    year: '2026',
    items: [
      { month: 'Aug', type: 'Education', text: 'Started M.Sc. in Computer Science at University of Science, VNU-HCM' },
      { month: 'Aug', type: 'Research', text: 'Video retrieval paper published in the SOICT 2025 proceedings', url: '/research#soict2025' },
      { month: 'Jul', type: 'Work', text: 'Software Engineer at Zalo', url: '/work' },
      { month: 'Mar', type: 'Education', text: 'Graduated from University of Information Technology, VNU-HCM, top 3 of major' },
    ],
  },
  {
    year: '2025',
    items: [
      { month: 'Nov', type: 'Research', text: 'First-author paper at IEEE KSE 2025, from our Top 2 system at ALQAC 2025', url: '/research#kse2025' },
      { month: 'Oct', type: 'Research', text: 'First-author paper at VLSP 2025, from our Top 2 system in the shared task', url: '/research#vlsp2025' },
      { month: 'Sep', type: 'Work', text: 'Joined Zalo through Zalo Tech Fresher, 1 of 30 from 2,500+ applicants', url: '/work' },
      { month: 'Apr', type: 'Project', text: 'CareBot, Top 5 at the GDG on Campus Hackathon (Southern Finals)', url: '/projects#carebot' },
    ],
  },
  {
    year: '2022',
    items: [
      { month: 'Oct', type: 'Education', text: 'Started B.Sc. in Information Technology at University of Information Technology, VNU-HCM' },
    ],
  },
];
