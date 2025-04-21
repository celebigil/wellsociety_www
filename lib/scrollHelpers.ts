import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Creates a pinned ScrollTrigger timeline
 */
export function createPinnedSection(
  trigger: string | Element,
  duration = '100%',
  createTimeline: (tl: gsap.core.Timeline) => void
) {
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger,
      start: 'top top',
      end: duration,
      pin: true,
      pinSpacing: true,
      scrub: true,
    },
  });

  createTimeline(timeline);

  return timeline;
}

/**
 * Creates a scrolling timeline without pinning
 */
export function createScrollingSection(
  trigger: string | Element,
  start = 'top bottom',
  end = 'bottom top',
  createTimeline: (tl: gsap.core.Timeline) => void
) {
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger,
      start,
      end,
      scrub: true,
    },
  });

  createTimeline(timeline);

  return timeline;
}

/**
 * Creates a snap-scrolling timeline with pinning
 */
export function createSnapSection(
  trigger: string | Element,
  snapPoints: number,
  createTimeline: (tl: gsap.core.Timeline) => void
) {
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger,
      start: 'top top',
      end: `+=${snapPoints * 100}%`,
      pin: true,
      pinSpacing: true,
      scrub: true,
      snap: {
        snapTo: Array.from({ length: snapPoints + 1 }, (_, i) => i / snapPoints),
        duration: { min: 0.1, max: 0.3 },
        delay: 0.1,
      },
    },
  });

  createTimeline(timeline);
  
  return timeline;
} 