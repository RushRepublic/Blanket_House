import Image from "next/image";
import { experiences } from "@/content/site";

// Row of tall photo cards rising from the bottom edge, under a centred heading on a solid ground.
export default function Experiences() {
  return (
    <section id="experiences" className="exp dark" aria-labelledby="exp-title">
      {/* Colour wash and film grain over the solid ground */}
      <div className="exp__veil" aria-hidden="true" />
      <div className="exp__grain" aria-hidden="true" />

      <div className="wrap exp__inner">
        <header className="exp__head">
          <p className="eyebrow eyebrow--gold">Chapter III · The world comes alive</p>
          <h2 id="exp-title" className="exp__title">
            Follow what stirs <em>your curiosity</em>
          </h2>
          <p className="exp__lede">
            Before the forest wakes, after darkness falls, where the spices reach the fire — choose the moments that will
            become part of your story.
          </p>
          <a href="#experiences" className="text-link text-link--light">
            See where curiosity leads
          </a>
        </header>

        <ul className="exp__cards">
          {experiences.map((e, i) => (
            <li key={e.title} className="exp-card" style={{ "--focus": e.focus } as React.CSSProperties}>
              <a href="#experiences" className="exp-card__link" data-cursor-text="View">
                {/* The photo keeps the open card's width; the card only reveals more of it, so it never rescales. */}
                <span className="exp-card__img">
                  <Image src={e.image} alt={e.alt} fill placeholder="blur" sizes="(max-width: 900px) 74vw, 640px" />
                </span>
                <span className="exp-card__shade" aria-hidden="true" />
                <div className="exp-card__copy">
                  <span className="exp-card__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="exp-card__title">{e.title}</h3>
                  <div className="exp-card__more">
                    <div className="exp-card__more-inner">
                      <span className="exp-card__text">{e.text}</span>
                      <span className="exp-card__tags">{e.tags.join(" · ")}</span>
                    </div>
                  </div>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
