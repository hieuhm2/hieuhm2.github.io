export interface Project {
  id: string; // dùng cho link từ Journey, vd: #carebot
  title: string;
  award?: string;
  description: string;
  image: string; // đường dẫn ảnh trong public/projects/
  links: { label: string; url: string }[];
}

export const projects: Project[] = [
  {
    id: 'carebot',
    title: 'CareBot: Personal Health Assistant',
    award: 'Top 5, GDG on Campus Hackathon 2025 (Southern Finals)',
    description:
      'A mobile app with an AI health chatbot, medical news and daily exercise streaks. The linked repo is the chatbot service, which uses retrieval-augmented generation with FastAPI, pgvector, and OpenAI or Gemini models.',
    image: '/projects/carebot.png',
    links: [{ label: 'Code', url: 'https://github.com/hieuhm2/carebot-backend' }],
  },
];
