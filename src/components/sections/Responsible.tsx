import Image from "next/image";
import { commitments } from "@/content/site";
import { img } from "@/content/images";

// A side-by-side split (content on solid ink, photo in a framed panel) rather than the old
// full-bleed photo with text and stats floating over it — the same split pattern already used
// for Destinations/Seasons, so it stays in the site's language while reading very differently
// from the Offers redesign right before it.
export default function Responsible() {
  return (
    <section id="responsible" className="resp dark" aria-labelledby="resp-title">
      <div className="resp__media">
        <div className="resp__media-frame">
          <Image
            src={img.responsibleBamboo}
            alt="Guests on a guided walk through the bamboo forest near Blanket Riverside"
            fill
            placeholder="blur"
            sizes="(max-width: 900px) 100vw, 46vw"
            style={{ objectPosition: "78% 55%" }}
          />
        </div>
      </div>

      <div className="resp__body">
        <div className="resp__content">
          <p className="eyebrow eyebrow--gold">Chapter VIII · Responsible Blanket</p>
          <h2 id="resp-title" className="h2 resp__title" data-split>
            Looking after the places we call home
          </h2>
          <p className="resp__lede" data-fade>
            Our stays depend on healthy forests, rivers and communities. Here is how we care for them.
          </p>

          <dl className="resp__stats">
            {commitments.map((c) => (
              <div key={c.label} data-fade>
                <dt>{c.value}</dt>
                <dd>{c.label}</dd>
              </div>
            ))}
          </dl>

          <a href="#responsible" className="btn btn--line-light">Read our commitments</a>
        </div>
      </div>
    </section>
  );
}
