"use client";

import { useEffect, useState, type CSSProperties } from "react";

const chapters = [
  { id: "intro", roman: "I", title: "The call to leave" },
  { id: "stays", roman: "II", title: "The houses hidden within" },
  { id: "experiences", roman: "III", title: "The world comes alive" },
  { id: "moments", roman: "IV", title: "A day that belongs to you" },
  { id: "journeys", roman: "V", title: "The road between worlds" },
  { id: "destinations", roman: "VI", title: "The turning of the seasons" },
  { id: "offers", roman: "VII", title: "Gifts along the way" },
  { id: "responsible", roman: "VIII", title: "What we protect" },
  { id: "reviews", roman: "IX", title: "Travellers' tales" },
  { id: "journal", roman: "Field notes", title: "A living landscape" },
  { id: "plan", roman: "Epilogue", title: "Your story begins here" },
];

export default function StoryReader() {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);

      const readingLine = window.innerHeight * 0.42;
      let current = 0;
      chapters.forEach((chapter, index) => {
        const section = document.getElementById(chapter.id);
        if (section && section.getBoundingClientRect().top <= readingLine) current = index;
      });
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <aside className="story-reader" aria-label="Story chapters">
      <div className="story-reader__progress" aria-hidden="true">
        <span style={{ "--reading-progress": progress } as CSSProperties} />
      </div>
      <div className="story-reader__current" aria-live="polite">
        <span>{chapters[active].roman}</span>
        <strong>{chapters[active].title}</strong>
      </div>
      <nav className="story-reader__chapters" aria-label="Jump to a chapter">
        {chapters.map((chapter, index) => (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            className={index === active ? "is-active" : undefined}
            aria-label={`${chapter.roman}: ${chapter.title}`}
            aria-current={index === active ? "location" : undefined}
          >
            <span />
          </a>
        ))}
      </nav>
    </aside>
  );
}
