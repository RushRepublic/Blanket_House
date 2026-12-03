import JourneyBackdrop from "../JourneyBackdrop";
import JourneyRoad from "../JourneyRoad";
import { journey } from "@/content/site";

export default function Journeys() {
  return (
    <section id="journeys" className="journey dark" aria-labelledby="journey-title">
      <JourneyBackdrop />

      <div className="wrap journey__grid">
        <header className="journey__head">
          <p className="eyebrow eyebrow--gold">Chapter V · The road between worlds</p>
          <h2 id="journey-title" className="h2" data-split>
            The story need not end in one place
          </h2>
          <p className="journey__intro" data-fade>
            Begin above a river. Follow the tea hills south. Arrive where the forest closes around you. We connect the stays,
            the road and the moments between them, so the journey feels continuous.
          </p>
          <p className="journey__feature" data-fade>
            <span className="eyebrow eyebrow--gold">Featured journey</span>
            <span className="journey__feature-title">
              {journey.title}: <em>{journey.subtitle}</em>
            </span>
          </p>
          <div className="journey__ctas" data-fade>
            <a href="#plan" className="btn btn--gold">Follow this journey</a>
            <a href="#plan" className="text-link text-link--light">Shape my own</a>
          </div>
        </header>

        <JourneyRoad />
      </div>
    </section>
  );
}
