import type { Metadata } from 'next';
import ResearchOverview from '@/components/home/ResearchOverview';

export const metadata: Metadata = {
  title: 'A five-step example | Epiphysics',
  description: 'Step through one made-up case to see how Epiphysics tests which description of a team predicts best.',
};
export default function Overview() { return <ResearchOverview />; }
