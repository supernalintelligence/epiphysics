'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';

const PATH_COOKIE = 'ep_last_path';
const SCROLL_COOKIE = 'ep_last_scroll';
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days, counted from the last visit. After that the site starts at home.
const SETTLE_MS = 3000; // How long a page may take to grow tall enough for the saved place.

function setCookie(name: string, value: string) {
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${MAX_AGE}; samesite=lax`;
}

function getCookie(name: string): string | null {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

/** Opening the site returns a visitor to the page, and the place on it, that they left. */
export default function SiteResume() {
  const pathname = usePathname();
  const router = useRouter();
  // The page before this one. Null means the site was just opened, not reached by a click inside it.
  const previous = useRef<string | null>(null);
  // The saved place, while the page is still being moved to it.
  const place = useRef(0);

  useEffect(() => {
    if (!pathname) return;

    if (previous.current !== pathname) {
      const opened = previous.current === null && !window.location.hash, last = opened ? getCookie(PATH_COOKIE) : null;
      if (pathname === '/' && last && last !== '/' && !last.startsWith('/api')) {
        router.replace(last); // This runs again on that page, still as just opened.
        return;
      }
      place.current = last === pathname ? Number(getCookie(SCROLL_COOKIE)) || 0 : 0;
      previous.current = pathname;
    }

    const save = () => {
      setCookie(SCROLL_COOKIE, String(place.current || Math.round(window.scrollY)));
      setCookie(PATH_COOKIE, pathname);
    };
    save();

    const stop = () => { place.current = 0; };
    const until = performance.now() + SETTLE_MS;
    let frame = 0;
    const settle = () => {
      if (!place.current) return;
      window.scrollTo({ top: place.current, behavior: 'instant' });
      if (Math.abs(window.scrollY - place.current) < 2 || performance.now() > until) stop();
      else frame = requestAnimationFrame(settle);
    };
    settle();

    // The visitor's own movement always wins.
    const moves = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
    moves.forEach(m => window.addEventListener(m, stop, { passive: true }));
    window.addEventListener('scroll', save, { passive: true });
    window.addEventListener('beforeunload', save);

    return () => {
      cancelAnimationFrame(frame);
      moves.forEach(m => window.removeEventListener(m, stop));
      window.removeEventListener('scroll', save);
      window.removeEventListener('beforeunload', save);
    };
  }, [pathname, router]);

  return null;
}
