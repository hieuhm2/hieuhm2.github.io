export interface JourneyItem {
  month: string;
  type: 'Work' | 'Research' | 'Project' | 'Education';
  text: string;
  url?: string; // mục chi tiết trên trang, để trống nếu không có
}

// Mới nhất lên đầu
export const journey: { year: string; items: JourneyItem[] }[] = [
  {
    year: '2026',
    items: [
      { month: 'Aug', type: 'Education', text: 'Started M.Sc. in Computer Science at University of Science, VNU-HCM, by direct admission' },
      { month: 'Aug', type: 'Research', text: 'Video retrieval paper published in the SOICT 2025 proceedings', url: '#soict2025' },
      { month: 'Jul', type: 'Work', text: 'Promoted to Software Engineer at Zalo', url: '#experience' },
      { month: 'Mar', type: 'Education', text: 'Graduated from University of Information Technology, VNU-HCM, with a GPA of 9.18/10, top 3 of my major' },
    ],
  },
  {
    year: '2025',
    items: [
      { month: 'Nov', type: 'Research', text: 'First-author paper at IEEE KSE 2025, from our Top 2 system at ALQAC 2025', url: '#kse2025' },
      { month: 'Oct', type: 'Research', text: 'First-author paper at VLSP 2025, from our Top 2 system in the shared task', url: '#vlsp2025' },
      { month: 'Sep', type: 'Work', text: 'Joined Zalo through Zalo Tech Fresher, 1 of 30 from 2,500+ applicants', url: '#experience' },
      { month: 'Apr', type: 'Project', text: 'CareBot, Top 5 at the GDG on Campus Hackathon (Southern Finals)', url: '#carebot' },
    ],
  },
  {
    year: '2022',
    items: [
      { month: 'Oct', type: 'Education', text: 'Started B.Sc. in Information Technology at University of Information Technology, VNU-HCM' },
    ],
  },
];
