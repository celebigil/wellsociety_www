import { useLocomotiveScroll } from '@/context/LocomotiveScrollContext';
import { useEffect, useState } from 'react';

type NavSection = {
  id: string;
  name: string;
};

export function useNavHighlight(sections: NavSection[]) {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const { scroll } = useLocomotiveScroll();

  useEffect(() => {
    if (!scroll) return;

    const handleScroll = () => {
      const sectionElements = sections
        .map(({ id }) => {
          const element = document.getElementById(id);
          if (!element) return null;

          const rect = element.getBoundingClientRect();
          return { id, top: rect.top, bottom: rect.bottom, height: rect.height };
        })
        .filter(Boolean);

      if (sectionElements.length === 0) return;

      const windowHeight = window.innerHeight;
      let maxVisibleSection = { id: '', visiblePercentage: 0 };

      sectionElements.forEach(section => {
        if (!section) return;

        const visibleTop = Math.max(0, section.top);
        const visibleBottom = Math.min(windowHeight, section.bottom);
        const visibleHeight = Math.max(0, visibleBottom - visibleTop);
        const visiblePercentage = visibleHeight / windowHeight;

        if (visiblePercentage > maxVisibleSection.visiblePercentage) {
          maxVisibleSection = { id: section.id, visiblePercentage };
        }
      });

      if (maxVisibleSection.id && maxVisibleSection.visiblePercentage > 0.2) {
        setActiveSection(maxVisibleSection.id);
      }
    };

    scroll.on('scroll', handleScroll);
    handleScroll();

    return () => {
      scroll.off('scroll', handleScroll);
    };
  }, [scroll, sections]);

  return activeSection;
}
