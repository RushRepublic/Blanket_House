import Image from "next/image";
import { stays } from "@/content/site";

export default function Stays() {
  return (
    <section id="stays" className="stays dark" aria-labelledby="stays-title">
      <header className="stays__head">
        <div className="wrap">
          <p className="eyebrow eyebrow--gold">Chapter II · The houses hidden within</p>
          <h2 id="stays-title" className="h2 stays__title" data-split>
            Places the landscape chose to keep
          </h2>
          <p className="stays__sub" data-fade>
            Not hotels placed upon the land, but intimate places shaped by it. Begin with the feeling you want to carry home.
          </p>

          <nav className="stays__picker" aria-label="Jump to a landscape" data-fade>
            {stays.map((s) => (
              <a key={s.slug} href={`#stay-${s.slug}`} className="stays__picker-item">
                <span className="stays__picker-icon">
                  <Image src={s.icon} alt="" fill sizes="88px" />
                </span>
                <span className="stays__picker-label">{s.landscape}</span>
              </a>
            ))}
          </nav>
        </div>
      </header>

      <div className="chapters">
        {stays.map((s, i) => [
          <article
            key={s.slug}
            className="chapter"
            style={{ "--mood": s.mood, "--media-focus": s.focus, zIndex: i + 1 } as React.CSSProperties}
            aria-labelledby={`stay-${s.slug}`}
          >
            <div className="chapter__media">
              <Image src={s.image} alt={s.imageAlt} fill placeholder="blur" sizes="100vw" style={{ objectPosition: "var(--media-focus, 50% 50%)" }} />
            </div>
            <div className="chapter__shade" aria-hidden="true" />
            <div className="chapter__dim" aria-hidden="true" />

            <div className="chapter__body wrap">
              {/* In normal document flow now, not position:absolute over the whole card — it used
                  to be sized/placed by viewport-relative offsets tuned for one device height, so a
                  short viewport (or an eyebrow that wrapped to a second line) could still push the
                  body content up into it. Stacked in flow above .chapter__main, the browser's own
                  layout guarantees it never overlaps, on any screen. */}
              <div className="chapter__ghost-row" aria-hidden="true">
                <svg className="chapter__ghost">
                  <defs>
                    <mask id={`ghost-mask-${s.slug}`}>
                      <text x="100%" y="0" className="chapter__ghost-text" fill="#fff">{s.location}</text>
                    </mask>
                  </defs>
                  <text x="100%" y="0" className="chapter__ghost-text chapter__ghost-text--stroke">{s.location}</text>
                </svg>
                <div
                  className="chapter__ghost-glass"
                  style={{ WebkitMaskImage: `url(#ghost-mask-${s.slug})`, maskImage: `url(#ghost-mask-${s.slug})` } as React.CSSProperties}
                />
              </div>
              <div className="chapter__main">
                <p className="eyebrow eyebrow--gold">
                  {s.location} · {s.landscape}
                </p>
                <h3 id={`stay-${s.slug}`} className="chapter__name">
                  {s.name}
                </h3>
                <p className="chapter__line">{s.line}</p>
                <dl className="chapter__facts">
                  <div>
                    <dt>Stay in</dt>
                    <dd>
                      <ul className="chapter__rooms">
                        {s.rooms.map((room) => (
                          <li key={room}>{room}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </dl>
                <div className="chapter__ctas">
                  <a href="#plan" className="btn btn--gold">Step inside {s.short}</a>
                  <a href="#book" className="text-link text-link--light">Check dates</a>
                </div>
              </div>
            </div>
          </article>,
          // Empty scroll space that keeps each resort on screen for a while before the next one
          // slides over it — the last resort has no "next" to hand off to, so skip its dwell
          // entirely rather than add scroll distance with nothing for it to do.
          i < stays.length - 1 && <div key={`${s.slug}-dwell`} className="chapter-dwell" aria-hidden="true" />,
        ])}
      </div>
    </section>
  );
}
