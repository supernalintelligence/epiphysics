import { redirect } from 'next/navigation';

/** The story is the home page's opening. The hash keeps SiteResume from sending a returning visitor elsewhere. */
export default function StoryPage() { redirect('/#story'); }
