"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import { monthFaqs, monthGuideDetails, monthImages, monthNames, seasons } from "@/content/site";
import { lockScroll } from "./SmoothScroll";

const seasonFor = (month: number) => seasons.find((s) => s.months.includes(month)) ?? seasons[0];

export default function SeasonGuide() {
  // Start on the build month so server and browser render the same HTML, then move to today's month.
  const [month, setMonth] = useState(() => new Date().getMonth() + 1);
  const [guideOpen, setGuideOpen] = useState(false);
  useEffect(() => setMonth(new Date().getMonth() + 1), []);
  useEffect(() => {
    if (!guideOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setGuideOpen(false);
    };
    lockScroll(true);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [guideOpen]);

  const season = seasonFor(month);
  const fullGuide = monthGuideDetails[month - 1];

  return (
    <>
    <div className="seasons">
      <div className="seasons__media" aria-hidden="true">
        {monthImages.map((m, i) => (
          <Image
            key={i}
            src={m.image}
            alt=""
            fill
            sizes="100vw"
            placeholder="blur"
            className={i + 1 === month ? "is-active" : ""}
          />
        ))}
      </div>

      <div className="seasons__body">
        <div className="seasons__top">
          <header className="dest__head">
            <p className="eyebrow eyebrow--gold">Chapter VI · The turning of the seasons</p>
            <h2 id="dest-title" className="h2" data-split>
              Every season tells a different story
            </h2>
          </header>

          <div className="months" role="tablist" aria-label="Choose a month">
            {monthNames.map((name, i) => (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={month === i + 1}
                aria-controls="season-panel"
                className="months__tab"
                onClick={() => { setMonth(i + 1); setGuideOpen(false); }}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <div id="season-panel" role="tabpanel" className="seasons__panel" key={season.id}>
          <div className="seasons__lead">
            <p className="eyebrow eyebrow--light">{monthNames[month - 1]} · {season.name}</p>
            <h3 className="seasons__title">{season.title}</h3>
            <p>{season.summary}</p>
          </div>
          <div className="seasons__places">
            <div>
              <p className="eyebrow eyebrow--light">Munnar highlights</p>
              <p>{season.highlights}</p>
              <a href="#stays" className="text-link text-link--light">Find your Munnar stay</a>
            </div>
            <div>
              <p className="eyebrow eyebrow--light">Seasonal experiences</p>
              <p>{season.experience}</p>
              <a href="#experiences" className="text-link text-link--light">Explore Munnar experiences</a>
            </div>
          </div>
          <button type="button" className="btn btn--gold seasons__read-more" onClick={() => setGuideOpen(true)}>
            Read the full {monthNames[month - 1]} guide
          </button>
        </div>
      </div>
    </div>
    {guideOpen && createPortal(
      <div className="season-modal" role="presentation" onMouseDown={() => setGuideOpen(false)}>
        <section
          className="season-modal__dialog"
          role="dialog"
          aria-modal="true"
          aria-labelledby="season-modal-title"
          data-lenis-prevent
          onMouseDown={(event) => event.stopPropagation()}
        >
          <button type="button" className="season-modal__close" aria-label="Close month guide" onClick={() => setGuideOpen(false)} autoFocus>×</button>
          <div className="season-modal__hero">
            <Image src={monthImages[month - 1].image} alt={monthImages[month - 1].alt} fill sizes="(max-width: 700px) 100vw, 760px" placeholder="blur" />
          </div>
          <div className="season-modal__content">
            <p className="eyebrow eyebrow--gold">Munnar in {monthNames[month - 1]} · {season.name}</p>
            <h2 id="season-modal-title" className="season-modal__title">{season.title}</h2>
            <p className="season-modal__intro">{season.summary}</p>
            <div className="season-modal__details">
              <div>
                <p className="eyebrow eyebrow--gold">Places and seasonal highlights</p>
                <p>{season.highlights}</p>
              </div>
              <div>
                <p className="eyebrow eyebrow--gold">What to experience</p>
                <p>{season.experience}</p>
              </div>
            </div>
            <div className="season-modal__guide-grid">
              <article>
                <p className="eyebrow eyebrow--gold">Weather and conditions</p>
                <p>{fullGuide.weather}</p>
              </article>
              <article>
                <p className="eyebrow eyebrow--gold">Nature and seasonal colour</p>
                <ul>{fullGuide.nature.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
              <article>
                <p className="eyebrow eyebrow--gold">Festivals and local culture</p>
                <ul>{fullGuide.culture.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
              <article>
                <p className="eyebrow eyebrow--gold">Farms and local produce</p>
                <ul>{fullGuide.produce.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
              <article>
                <p className="eyebrow eyebrow--gold">Places to explore</p>
                <ul>{fullGuide.places.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
              <article>
                <p className="eyebrow eyebrow--gold">Things to do</p>
                <ul>{fullGuide.activities.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            </div>
            <div className="season-modal__planning">
              <div>
                <p className="eyebrow eyebrow--gold">What to wear and carry</p>
                <p>{fullGuide.planning}</p>
              </div>
              <div>
                <p className="eyebrow eyebrow--gold">Who will enjoy this month?</p>
                <p>{fullGuide.bestFor}</p>
              </div>
            </div>
            <div className="seasons__faq" aria-labelledby="season-modal-faq-title">
              <p id="season-modal-faq-title" className="eyebrow eyebrow--gold">Frequently asked questions</p>
              <div className="seasons__faq-list">
                {monthFaqs[month - 1].map((faq) => (
                  <details key={faq.question} className="seasons__faq-item">
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
            <div className="season-modal__actions">
              <a href="#stays" className="btn btn--gold" onClick={() => setGuideOpen(false)}>Find your Munnar stay</a>
              <a href="#experiences" className="text-link" onClick={() => setGuideOpen(false)}>Explore experiences</a>
            </div>
          </div>
        </section>
      </div>,
      document.body,
    )}
    </>
  );
}
