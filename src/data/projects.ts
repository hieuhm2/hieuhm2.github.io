export interface Project {
  id?: string; // dùng cho link từ timeline ở Home, vd: /projects#carebot
  title: string;
  description: string;
  image: string; // đường dẫn ảnh trong public/projects/
  imageCredit?: string; // dòng ghi nguồn dưới hình
  categories: string[]; // dùng để lọc theo tab, vd: ['NLP & Retrieval', 'Backend']
  links: { label: string; url: string }[];
}

export const projectCategories = ['All', 'NLP & Retrieval', 'Computer Vision', 'Backend'];

export const projects: Project[] = [
  {
    title: 'Hybrid Retrieval for Vietnamese Legal Text',
    description:
      'Our ALQAC 2025 entry, ranked 2nd in legal document retrieval with an F2 score of 89.70%. It predicts the relevant law and runs embedding search inside it, runs BM25 across all laws, then fuses the two result lists and reranks them.',
    image: '/research/alqac2025-architecture.png',
    imageCredit: 'Figure from the paper, © 2025 IEEE',
    categories: ['NLP & Retrieval'],
    links: [
      { label: 'Code', url: 'https://github.com/hieuhm2/alqac2025' },
      { label: 'Paper', url: 'https://ieeexplore.ieee.org/document/11309639' },
    ],
  },
  {
    title: 'Multimodal Legal QA on Vietnamese Traffic Signs',
    description:
      'Our VLSP 2025 MLQA-TSR entry, ranked 2nd in legal article retrieval. It detects the signs in a road photo, matches them to images in the law, and traverses a graph of the law to find the articles that apply.',
    image: '/projects/vlsp25.png',
    categories: ['NLP & Retrieval', 'Computer Vision'],
    links: [
      { label: 'Code', url: 'https://github.com/hieuhm2/vlsp25' },
      { label: 'Paper', url: 'https://aclanthology.org/2025.vlsp-1.49/' },
    ],
  },
  {
    id: 'carebot',
    title: 'CareBot: Personal Health Assistant',
    description:
      'Our Top 5 project at the GDG on Campus Hackathon 2025 (Southern Finals): a mobile app with an AI health chatbot, medical news and daily exercise streaks. The linked repo is the chatbot service, which uses retrieval-augmented generation with FastAPI, pgvector, and OpenAI or Gemini models.',
    image: '/projects/carebot.png',
    categories: ['NLP & Retrieval', 'Backend'],
    links: [{ label: 'Code', url: 'https://github.com/hieuhm2/carebot-backend' }],
  },
];
