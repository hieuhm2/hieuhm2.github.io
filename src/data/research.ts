export interface ResearchLink {
  label: string;
  url: string;
}

export interface Publication {
  id: string; // dùng cho link từ Journey, vd: #kse2025
  title: string;
  authors: string[]; // tên của bạn nên khớp với profile.name để in đậm
  venue: string;
  date?: string;
  image?: string;
  imageCredit?: string; // dòng ghi nguồn dưới hình
  award?: string;
  bibtex: string;
  links: ResearchLink[];
}

// Mới nhất lên đầu, bài first-author trước
export const publications: Publication[] = [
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
    date: 'Nov 2025',
    image: '/research/alqac2025-architecture.png',
    imageCredit: '© 2025 IEEE',
    links: [
      { label: 'Paper', url: 'https://ieeexplore.ieee.org/document/11309639' },
      { label: 'Code', url: 'https://github.com/hieuhm2/alqac2025' },
    ],
    award: 'Top 2, ALQAC 2025 legal document retrieval',
    bibtex: `@INPROCEEDINGS{11309639,
  author={Huynh, Hieu M. and Nguyen, Lam M. H. and Pham, Thang Q. and Mai, Khang Huy and Van Nguyen, Kiet},
  booktitle={2025 17th International Conference on Knowledge and System Engineering (KSE)}, 
  title={Local Focus, Global Coverage: A Hybrid Retrieval Architecture for Legal Text}, 
  year={2025},
  volume={},
  number={},
  pages={1-6},
  keywords={Knowledge engineering;Accuracy;Law;Semantic search;Large language models;Pipelines;Knowledge graphs;Systems engineering and theory;Question answering (information retrieval);Cognition;ALQAC2025;Legal Document Retrieval;Legal Question Answering;Large Language Model},
  doi={10.1109/KSE68178.2025.11309639}}
`,
  },
  {
    id: 'vlsp2025',
    title:
      'Reading the Signs: A Graph-Based System for Multimodal Information Retrieval on Vietnamese Traffic Law',
    authors: ['Minh Hieu Huynh', 'An Nguyen Tran Khuong', 'Dai Phan Trong', 'Tin Van Huynh'],
    venue: 'International Workshop on Vietnamese Language and Speech Processing (VLSP 2025)',
    date: 'Oct 2025',
    image: '/research/vlsp25-signs.png', // Figure 2 trong paper
    imageCredit: '© 2025 ACL, CC BY 4.0',
    links: [
      { label: 'Paper', url: 'https://aclanthology.org/2025.vlsp-1.49/' },
      { label: 'Code', url: 'https://github.com/hieuhm2/vlsp25' },
    ],
    award: 'Top 2, VLSP 2025 multimodal legal retrieval',
    bibtex: `@inproceedings{huynh-etal-2025-reading,
  title     = {Reading the Signs: A Graph-Based System for Multimodal Information Retrieval on {V}ietnamese Traffic Law},
  author    = {Huynh, Hieu Minh and Khuong, An Nguyen Tran and Trong, Dai Phan and Huynh, Tin Van},
  editor    = {Mai, Luong Chi and Huyen, Nguyen Thi Minh and Trang, Nguyen Thi Thu},
  booktitle = {Proceedings of the 11th International Workshop on {V}ietnamese Language and Speech Processing},
  year      = {2025},
  month     = oct,
  address   = {Hanoi, Vietnam},
  publisher = {Association for Computational Linguistics},
  url       = {https://aclanthology.org/2025.vlsp-1.49/},
  pages     = {410--417}
}`,
  },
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
      'International Symposium on Information and Communication Technology (SOICT 2025). First published in CCIS vol. 2915, pp. 542-552, 2026, by Springer Nature', // câu ghi nguồn theo hợp đồng Springer
    image: '/research/soict2025-rerank.png',
    imageCredit: '© 2026 The Authors',
    links: [{ label: 'Paper', url: 'https://doi.org/10.1007/978-981-92-2597-2_43' }],
    bibtex: `
@InProceedings{10.1007/978-981-92-2597-2_43,
author="Khuong, An Nguyen Tran
and Vu Minh, Hieu
and Binh, Nguyen Le
and Minh, Hieu Huynh
and Trong, Dai Phan",
editor="Buntine, Wray
and Fjeld, Morten
and Sch{\"o}ffmann, Klaus
and Tran The, Truyen
and Tran, Minh-Triet
and Binh, Huynh Thi Thanh
and Dam, Tuan",
title="Tournament-Inspired Elimination Reranking for Multi-Modal Video Retrieval",
booktitle="Information and Communication Technology",
year="2027",
publisher="Springer Nature Singapore",
address="Singapore",
pages="542--552",
abstract="This paper presents a novel multi-modal video retrieval framework designed to enable efficient and accurate content discovery across large-scale video datasets. The system integrates multiple vision--language models to enhance semantic alignment between textual queries and video content. A key contribution is a double-elimination reranking mechanism inspired by tournament structures, which improves recall and ranking stability through multi-stage candidate evaluation. The framework employs a three-tier storage architecture comprising Milvus for vector similarity search, Elasticsearch for hybrid lexical--semantic retrieval, and MongoDB for metadata management. Reciprocal Rank Fusion is used to combine results from multiple encoders, while post-retrieval reasoning with Gemini is applied to answer user queries and align frames with corresponding events. Demonstrated in the Ho Chi Minh City AI Challenge 2025, our team chmod+x achieved a score of 81.59/88 in the Preliminary Round.",
isbn="978-981-92-2597-2"
}
`,
  },
];
