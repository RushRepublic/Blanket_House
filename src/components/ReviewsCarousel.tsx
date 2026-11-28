"use client";

import { useRef } from "react";

type Review = {
  lead: string;
  body: string[];
  rating: number;
  by: string;
  source: string;
};

export default function ReviewsCarousel({ reviews }: { reviews: Review[] }) {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scrollByCard = (dir: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>(".review-carousel__card");
    if (!track || !card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap || "0");
    track.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: "smooth" });
  };

  return (
    <div className="review-carousel">
      <div className="review-carousel__track" ref={trackRef}>
        {reviews.map((r, i) => (
          <figure className="review review-carousel__card" key={i}>
            <span className="review__mark" aria-hidden="true">“</span>

            <div className="review__stars" aria-label={`${r.rating} out of 5 stars`}>
              {Array.from({ length: 5 }, (_, j) => (
                <svg key={j} viewBox="0 0 20 20" aria-hidden="true" className={j < r.rating ? "is-full" : ""}>
                  <path d="M10 1.5l2.6 5.46 5.9.86-4.27 4.26 1 6.02L10 15.1l-5.23 2.9 1-6.02L1.5 7.82l5.9-.86L10 1.5Z" />
                </svg>
              ))}
            </div>

            <blockquote className="review__quote">{r.lead}</blockquote>

            <div className="review__body">
              {r.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <figcaption>
              <span className="review__by">{r.by}</span>
              <span className="review__source">{r.source}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      {reviews.length > 1 && (
        <div className="review-carousel__nav">
          <button type="button" className="review-carousel__arrow" onClick={() => scrollByCard(-1)} aria-label="Scroll to previous reviews">
            ←
          </button>
          <button type="button" className="review-carousel__arrow" onClick={() => scrollByCard(1)} aria-label="Scroll to more reviews">
            →
          </button>
        </div>
      )}
    </div>
  );
}
