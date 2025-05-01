"use client";

import { useNavHighlight } from "@/lib/useNavHighlight";

const sections = [
  { id: "experience", name: "Experience" },
  { id: "membership", name: "Membership" },
  { id: "socialLife", name: "Social Life" },
  { id: "concierge", name: "Concierge" },
];

export default function SideNav() {
  const activeSection = useNavHighlight(sections);

  return (
    <nav className="fixed left-[6rem] bottom-[6rem] mix-blend-difference z-50 opacity-90 transition-opacity duration-700 hover:opacity-100">
      <ul className="flex flex-col space-y-5">
        {sections.map(({ id, name }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={activeSection === id ? "nav-link--active" : "nav-link"}
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById(id)
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
