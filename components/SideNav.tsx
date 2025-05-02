"use client";

import { useNavHighlight } from "@/lib/useNavHighlight";
import { useLocomotiveScroll } from "@/context/LocomotiveScrollContext";

const sections = [
  { id: "experience", name: "Experience" },
  { id: "membership", name: "Membership" },
  { id: "social-life", name: "Social Life" },
  { id: "concierge", name: "Contact Us" },
];

export default function SideNav() {
  const activeSection = useNavHighlight(sections);
  const { scroll } = useLocomotiveScroll();

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    if (scroll) {
      scroll.scrollTo(`#${id}`, {
        offset: 0,
        duration: 1000,
        easing: [0.25, 0.0, 0.35, 1.0],
      });
    }
  };

  return (
    <nav className="fixed right-[2rem] top-[5.5rem] lg:top-auto lg:right-auto lg:left-[6rem] lg:bottom-[6rem] mix-blend-difference z-50 opacity-90 transition-opacity duration-700 hover:opacity-100">
      <ul className="flex lg:flex-col gap-[8px] lg:gap-[1rem]">
        {sections.map(({ id, name }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={
                activeSection === id ? "nav-link--active" : "nav-link ml-auto"
              }
              onClick={(e) => handleNavClick(e, id)}
              data-scroll-to={`#${id}`}
            >
              {name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
