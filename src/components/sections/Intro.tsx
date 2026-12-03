import Backdrop from "../Backdrop";
import { img } from "@/content/images";

const statement = "Somewhere, the world grows quiet.";

export default function Intro() {
  return (
    <section id="intro" className="intro dark" aria-labelledby="intro-title">
      <Backdrop image={img.introHilltopAerial} shade="full" parallax={0} />

      <div className="intro__stage wrap">
        <p className="eyebrow eyebrow--gold">Chapter I · The call to leave</p>
        <h2 id="intro-title" className="intro__statement" data-read>
          {statement.split(" ").map((word, i) => (
            <span key={i} className="read-w">
              {word}{" "}
            </span>
          ))}
        </h2>
        <div className="intro__copy">
          <p className="intro__lede">
            You do not always need to go farther. Sometimes, you need to go deeper — beyond the familiar, into a landscape
            where the day is measured in birdsong, rain and changing light.
          </p>
          <p>
            Wake beside a waterfall, dine above a river, or sleep where the forest begins. At Blanket, nature does not
            surround your stay. It becomes part of it. Three landscapes are waiting; the first choice is yours.
          </p>
          <a href="#stays" className="text-link text-link--light">Find the world that calls to you</a>
        </div>
      </div>
    </section>
  );
}
