import Image from "next/image";
import { offers } from "@/content/site";
import { img } from "@/content/images";

// A solid-ground card layout rather than text-over-photo: a centred intro, three reasons to
// book direct as their own cards, then the seasonal offer as a distinct photo-and-copy banner.
export default function Offers() {
  return (
    <section id="offers" className="offers dark" aria-labelledby="offers-title">
      <div className="wrap offers__inner">
        <header className="offers__head">
          <p className="eyebrow eyebrow--gold offers__eyebrow">Chapter VII · Gifts along the way</p>
          <h2 id="offers-title" className="h2" data-split>
            A little more to your story
          </h2>
        </header>

        <ul className="offers__grid">
          {offers.map((o, i) => (
            <li key={o.title} className="offer-card" data-fade>
              <span className="offer-card__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3>{o.title}</h3>
              <p>{o.text}</p>
            </li>
          ))}
        </ul>

        <div className="offers__seasonal" data-fade>
          <div className="offers__seasonal-media">
            <Image
              src={img.offerPoolVillaSunset}
              alt="Private pool of a Riverside Pool Villa at sunset, with the hills glowing behind"
              fill
              placeholder="blur"
              sizes="(max-width: 900px) 100vw, 640px"
            />
          </div>
          <div className="offers__seasonal-copy">
            <span className="eyebrow eyebrow--gold">A future seasonal chapter</span>
            <span className="offers__seasonal-title">Stay a little longer</span>
            <a href="#plan" className="btn btn--gold">Ask what is available</a>
          </div>
        </div>
      </div>
    </section>
  );
}
