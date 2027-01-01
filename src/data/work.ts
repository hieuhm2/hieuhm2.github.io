export interface TimelineEntry {
  role: string;
  org: string;
  logo: string; // đường dẫn ảnh logo trong public/
  dates: string;
  location: string;
  bullets: string[];
}

export const workExperience: TimelineEntry[] = [
  {
    role: 'Software Engineer (promoted July 2026)',
    org: 'Zalo (VNG Corporation)',
    logo: '/logos/zalo.svg',
    dates: 'September 2025 - Present',
    location: 'Ho Chi Minh City, Vietnam',
    bullets: [
      'Backend engineer on Zalo Video, a short-video social platform.',
      'Cut broadcast time for 1M out-app push notifications from 105 to 20 minutes by making slow downstream calls concurrent, redesigning the Redis data layout to remove 7-10 round trips per user, and using BitSet for membership checks over 30M+ user sets.',
      'Developed the backend for a 22-day in-app campaign on an event-driven stack (Java, Kafka, Redis, in-house NoSQL), reaching 141,000+ participants.',
      'Own an AI-driven API testing platform end to end. It runs LLM-generated tests on every staging deploy and gates promotion to production; the pilot covers 170+ APIs with 1,300+ test cases.',
      'Use Claude Code as the primary development tool.',
      'Selected as 1 of 30 from 2,500+ applicants for Zalo Tech Fresher 2025, and built a Badge Gamification prototype as the program project.',
    ],
  },
];
