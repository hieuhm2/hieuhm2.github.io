export interface ResearchLink {
  label: string;
  url: string;
}

export interface Publication {
  id: string; // dùng cho link từ timeline ở Home, vd: /research#kse2025
  title: string;
  authors: string[]; // tên của bạn nên khớp với profile.name để in đậm
  venue: string;
  date: string;
  image?: string; // chỉ dùng cho "featured" publications
  imageCredit?: string; // dòng ghi nguồn dưới hình
  description?: string;
  links: ResearchLink[];
}

export const featuredResearch: Publication[] = [
  {
    id: 'kse2025',
    title: 'Local Focus, Global Coverage: A Hybrid Retrieval Architecture for Legal Text',
    authors: [
      'Minh Hieu Huynh',
      'Lam M. H. Nguyen',
      'Thang Q. Pham',
      'Khang Huy Mai',
      'Kiet Van Nguyen',
    ],
    venue: 'International Conference on Knowledge and System Engineering (IEEE KSE 2025)',
    date: 'November 2025',
    image: '/research/alqac2025-architecture.png',
    imageCredit: 'Figure from the paper, © 2025 IEEE',
    description:
      'Finds the Vietnamese law articles that answer a question. Local retrieval predicts the relevant law and searches inside it, global retrieval searches every law, and the two result lists are fused and reranked with a cross-encoder.',
    links: [
      { label: 'Paper', url: 'https://ieeexplore.ieee.org/document/11309639' },
      { label: 'Code', url: 'https://github.com/hieuhm2/alqac2025' },
    ],
  },
  {
    id: 'vlsp2025',
    title:
      'Reading the Signs: A Graph-Based System for Multimodal Information Retrieval on Vietnamese Traffic Law',
    authors: ['Minh Hieu Huynh', 'An Nguyen Tran Khuong', 'Dai Phan Trong', 'Tin Van Huynh'],
    venue: 'International Workshop on Vietnamese Language and Speech Processing (VLSP 2025)',
    date: 'October 2025',
    image: '/research/vlsp25-overview.png', // Figure 1 trong paper
    description:
      'Given a road photo and a question, finds the traffic law articles that apply. Signs detected in the photo are matched to sign images in the law, then a breadth-first search over a graph of articles, images and tables collects the connected articles.',
    links: [
      { label: 'Paper', url: 'https://aclanthology.org/2025.vlsp-1.49/' },
      { label: 'Code', url: 'https://github.com/hieuhm2/vlsp25' },
    ],
  },
];

export const publications: Publication[] = [
  ...featuredResearch,
  {
    id: 'soict2025',
    title: 'Tournament-Inspired Elimination Reranking for Multi-Modal Video Retrieval',
    authors: [
      'An Nguyen Tran Khuong',
      'Hieu Vu Minh',
      'Nguyen Le Binh',
      'Minh Hieu Huynh',
      'Dai Phan Trong',
    ],
    venue:
      'International Symposium on Information and Communication Technology (SOICT 2025), Springer CCIS vol. 2915',
    date: 'August 2026',
    links: [{ label: 'Paper', url: 'https://doi.org/10.1007/978-981-92-2597-2_43' }],
  },
];
