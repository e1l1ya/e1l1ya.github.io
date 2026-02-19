
import { BlogPost, VideoEntry } from '../types';

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'serial-react-1',
    title: 'Bypassing WAFs with Unicode Normalization',
    excerpt: 'Techniques for bypassing modern Web Application Firewalls using specific encoding quirks.',
    date: '2024-05-01',
    tags: ['Web_Security', 'WAF_Bypass'],
    seriesId: 'waf-series',
    seriesOrder: 1,
    coverImage: 'https://picsum.photos/seed/waf/800/400',
    mediumUrl: 'https://medium.com/@e1l1ya/waf-bypass-unicode',
    content: '' // Redirecting to Medium
  },
  {
    id: 'serial-react-2',
    title: 'Advanced WAF Evasion Part 2',
    excerpt: 'Using HTTP Parameter Pollution to confuse backend parser logic.',
    date: '2024-05-05',
    tags: ['Web_Security', 'HPP'],
    seriesId: 'waf-series',
    seriesOrder: 2,
    coverImage: 'https://picsum.photos/seed/evasion/800/400',
    mediumUrl: 'https://medium.com/@e1l1ya/waf-evasion-hpp',
    content: ''
  },
  {
    id: 'tailwind-secrets',
    title: 'Domain Escalation via Print Spooler',
    excerpt: 'Detailed writeup on exploiting legacy print services to gain Domain Admin rights.',
    date: '2024-04-20',
    tags: ['Active_Directory', 'Exploitation'],
    coverImage: 'https://picsum.photos/seed/ad/800/400',
    mediumUrl: 'https://medium.com/@e1l1ya/ad-privesc-spooler',
    content: ''
  }
];

export const VIDEOS: VideoEntry[] = [
  {
    id: 'v1',
    title: 'Practical Red Teaming: Lateral Movement',
    youtubeId: 'dQw4w9WgXcQ',
    publishedAt: '2024-05-10',
    tags: ['RedTeam', 'OSCP'],
    thumbnail: 'https://picsum.photos/seed/video1/600/340',
    description: `Demonstrating lateral movement techniques in a locked-down Windows environment.`
  }
];
