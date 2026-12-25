import React from 'react';
import { act, render } from '@testing-library/react';
import Stage from './Stage';

/** Browser parts jsdom lacks, kept as small as the drawing needs. */
let frames: Map<number, FrameRequestCallback>, time: number, id: number, dotsDrawn: number, disconnected: number;
const listening = new Set<string>();
const tick = (n = 1) => act(() => { for (let i = 0; i < n; i++) { const due = [...frames.values()]; frames.clear(); time += 16.7; due.forEach(f => f(time)); } });

function setup(reduce: boolean) {
  frames = new Map(); time = id = dotsDrawn = disconnected = 0; listening.clear();
  jest.useFakeTimers();
  jest.spyOn(window, 'requestAnimationFrame').mockImplementation(f => { frames.set(++id, f); return id; });
  jest.spyOn(window, 'cancelAnimationFrame').mockImplementation(n => { frames.delete(n); });
  jest.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(1440);
  jest.spyOn(Element.prototype, 'clientHeight', 'get').mockReturnValue(900);
  const pen = new Proxy({ fillRect: () => { dotsDrawn++; } } as Record<string, unknown>, { get: (o, k: string) => o[k] ?? (() => {}), set: () => true });
  jest.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(((kind: string) => kind === '2d' ? pen : null) as never);
  const watcher = (first: unknown[]) => class { constructor(private run: (e: unknown[]) => void) {} observe() { this.run(first); } disconnect() { disconnected++; } };
  Object.assign(window, { ResizeObserver: watcher([]), IntersectionObserver: watcher([{ isIntersecting: true }]) });
  const query = { matches: reduce, addEventListener: () => listening.add('query change'), removeEventListener: () => listening.delete('query change') };
  window.matchMedia = (() => query) as unknown as typeof window.matchMedia;
  // Only the targets the drawing listens on. jsdom gives window its own copy of these two methods.
  const watched = ['scroll', 'pointermove', 'visibilitychange', 'webglcontextlost', 'webglcontextrestored'];
  [window, document, HTMLCanvasElement.prototype].forEach(target => {
    const add = target.addEventListener, remove = target.removeEventListener;
    jest.spyOn(target, 'addEventListener').mockImplementation(function (this: EventTarget, ...a: Parameters<typeof add>) { if (watched.includes(a[0])) listening.add(a[0]); add.apply(this ?? target, a); } as never);
    jest.spyOn(target, 'removeEventListener').mockImplementation(function (this: EventTarget, ...a: Parameters<typeof add>) { if (watched.includes(a[0])) listening.delete(a[0]); remove.apply(this ?? target, a); } as never);
  });
  return render(<Stage progress={{ current: 1.5 }} className="" />);
}
afterEach(() => { jest.useRealTimers(); jest.restoreAllMocks(); });

it('draws without WebGL, stops while the context is lost, and draws again once it is back', () => {
  const { container } = setup(false), canvas = container.querySelector('canvas')!;
  tick(3); expect(dotsDrawn).toBeGreaterThan(3000);
  const loss = new Event('webglcontextlost', { cancelable: true }); canvas.dispatchEvent(loss); dotsDrawn = 0;
  expect(loss.defaultPrevented).toBe(true); // Otherwise the browser never gives the context back.
  tick(3); expect(dotsDrawn).toBe(0);
  canvas.dispatchEvent(new Event('webglcontextrestored'));
  tick(3); expect(dotsDrawn).toBeGreaterThan(3000);
});

it('draws the scene and then rests when the visitor asks for less motion', () => {
  setup(true);
  tick(10);
  expect(dotsDrawn).toBeGreaterThan(3000); expect(frames.size).toBe(0);
});

it('lets go of every listener, observer, timer and frame when it leaves the page', () => {
  const { unmount } = setup(false);
  tick(3); expect(listening.size).toBe(6); expect(frames.size).toBe(1); expect(jest.getTimerCount()).toBeGreaterThan(0);
  unmount();
  expect([...listening]).toEqual([]); expect(disconnected).toBe(2); expect(frames.size).toBe(0); expect(jest.getTimerCount()).toBe(0);
});
