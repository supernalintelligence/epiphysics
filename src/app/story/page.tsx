import type { Metadata } from 'next';
import Story from '@/components/story/Story';

export const metadata: Metadata = {
  title: 'How things assemble, survive and grow | Epiphysics',
  description: 'A story in moving dots and graphs: bonds, loops, repair, copies and levels, and what has been tested so far.',
  alternates: { canonical: '/story' },
};

export default function StoryPage() { return <Story />; }
