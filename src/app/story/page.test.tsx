import { redirect } from 'next/navigation';
import StoryPage from './page';

jest.mock('next/navigation', () => ({ redirect: jest.fn() }));

it('opens the story on the home page, with the hash that keeps a returning visitor there', () => {
  StoryPage();
  expect(redirect).toHaveBeenCalledWith('/#story');
});
