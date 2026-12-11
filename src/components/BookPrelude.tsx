"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { PageFlip } from "page-flip";
import { gsap } from "@/lib/gsap";
import { img } from "@/content/images";
import Logo from "./Logo";

type StoryPage = { image: StaticImageData | string; eyebrow: string; title: string; position?: string };

const storyPages: StoryPage[] = [
  { image: img.journeyTeaValley, eyebrow: "Beyond the familiar", title: "The hills disappear into cloud" },
  { image: img.stayDaysNest, eyebrow: "Chapter one", title: "Where the forest begins" },
  { image: img.landForest, eyebrow: "Follow the quiet", title: "A world sheltered by green" },
  { image: img.landRiver, eyebrow: "Chapter two", title: "Where the river keeps time" },
  { image: img.stayRiversideDeck, eyebrow: "Stay a little longer", title: "Let the current carry the day" },
  { image: img.mCandleGazebo, eyebrow: "Chapter three", title: "Where lanterns glow after dusk" },
];

const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));
const nextPaint = () => new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));

const waitForFlip = (instance: PageFlip, timeout = 820) =>
  new Promise<void>((resolve) => {
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      instance.off("flip");
      resolve();
    };
    instance.on("flip", finish);
    window.setTimeout(finish, timeout);
  });

export default function BookPrelude() {
  const [visible, setVisible] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const book = useRef<HTMLDivElement>(null);
  const templates = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rootElement = root.current;
    const stageElement = stage.current;
    const bookElement = book.current;
    const templateElement = templates.current;
    if (!rootElement || !stageElement || !bookElement || !templateElement) return;

    document.documentElement.classList.add("prelude-active");
    let cancelled = false;
    let released = false;
    let coverProxy: HTMLElement | undefined;
    let pageFlip: PageFlip | undefined;

    const release = () => {
      if (cancelled || released) return;
      released = true;
      gsap.killTweensOf([rootElement, bookElement, ".book-prelude__invitation", ".hero", ".hero-booking"]);
      gsap.set(document.querySelectorAll(".hero, .hero-booking"), { autoAlpha: 1, scale: 1 });
      gsap.set(rootElement, { autoAlpha: 0, pointerEvents: "none" });
      document.documentElement.classList.remove("prelude-active", "prelude-revealing");
      setVisible(false);
    };

    // The prelude is decorative; a delayed asset or third-party animation must never
    // prevent access to the actual website.
    const failSafe = window.setTimeout(release, 6500);
    const context = gsap.context(() => {
      const hero = document.querySelectorAll(".hero, .hero-booking");
      gsap.set(hero, { autoAlpha: 0, scale: 1.025, transformOrigin: "50% 50%" });
      gsap.set(bookElement, {
        autoAlpha: 1,
        xPercent: 0,
        y: 0,
        z: 0,
        scale: 1,
        rotationX: 8,
        rotationY: -1.5,
        rotationZ: 0,
        transformPerspective: 1450,
      });
      gsap.set(".book-prelude__invitation", { autoAlpha: 0, y: 10 });
    }, rootElement);

    const tween = (target: gsap.TweenTarget, vars: gsap.TweenVars) =>
      new Promise<void>((resolve) => {
        gsap.to(target, { ...vars, onComplete: resolve });
      });

    const play = async () => {
      try {
        // Let the lightweight forest backdrop reach the screen before PageFlip performs
        // its synchronous layout pass. This removes the apparent freeze on first load.
        await nextPaint();
        await wait(720);
        await nextPaint();
        if (cancelled) return;
        const sheets = Array.from(templateElement.querySelectorAll<HTMLElement>(".book-prelude__sheet"), (sheet) => sheet.cloneNode(true) as HTMLElement);
        bookElement.replaceChildren(...sheets);
        // Hide the raw, unpositioned sheets (parchment-colored, stacked in normal flow)
        // the instant they land. The decode wait below is the first point where the
        // browser can actually paint a frame, and without this the stack would flash
        // on screen for that frame before PageFlip or the cover proxy take over.
        bookElement.classList.add("is-cover-ready");
        // A spread is two pages side by side, so each page can be at most half the stage. Fixed
        // desktop minimums (265 × 330) made the spread wider than a phone-sized stage, which
        // cropped the pages and skewed the turn; derive the minimums from the real stage instead.
        const pageMinWidth = Math.max(120, Math.min(265, Math.floor(bookElement.clientWidth / 2)));
        const pageMinHeight = Math.min(330, Math.floor((pageMinWidth * 620) / 500));
        const instance = new PageFlip(bookElement, {
          width: 500, height: 620, size: "stretch", minWidth: pageMinWidth, maxWidth: 500,
          minHeight: pageMinHeight, maxHeight: 620, maxShadowOpacity: 0.72, showCover: true,
          mobileScrollSupport: false, usePortrait: false, flippingTime: 560,
          drawShadow: true, autoSize: false, startPage: 0,
        });
        pageFlip = instance;

        // Decode the pages while the book is still invisible. The bounded wait keeps a slow
        // image response from delaying entry, while avoiding decode hitches during a turn.
        const pageImages = Array.from(bookElement.querySelectorAll<HTMLImageElement>("img"));
        pageImages.forEach((image) => { image.loading = "eager"; image.decoding = "async"; });
        await Promise.race([
          Promise.all(pageImages.map((image) => image.decode().catch(() => undefined))),
          wait(900),
        ]);
        if (cancelled) return;
        // Keep only the authored cover markup. PageFlip writes layout styles directly
        // onto every sheet as it loads; cloning the sheet afterwards also cloned those
        // temporary transforms and made the proxy jump outside the centered stage.
        const coverMarkup = sheets[0].innerHTML;
        const firstPageMarkup = sheets[1]?.innerHTML ?? "";

        instance.loadFromHTML(bookElement.querySelectorAll<HTMLElement>(".book-prelude__sheet"));

        // PageFlip's hard-cover renderer briefly stretches the cover and its reverse
        // across the whole landscape canvas. Use a visual copy for the first turn,
        // then advance the library instantly once that copy has landed. Subsequent
        // (soft) pages still use PageFlip's native curved-paper animation.
        coverProxy = document.createElement("div");
        coverProxy.className = "book-prelude__cover-proxy";
        const coverFront = document.createElement("div");
        coverFront.className = "book-prelude__cover-proxy-face book-prelude__cover-proxy-front book-prelude__cover";
        coverFront.innerHTML = coverMarkup;
        const coverBack = document.createElement("div");
        coverBack.className = "book-prelude__cover-proxy-face book-prelude__cover-proxy-back book-prelude__image-page";
        coverBack.innerHTML = firstPageMarkup;
        coverProxy.append(coverFront, coverBack);
        coverProxy.setAttribute("aria-hidden", "true");
        stageElement.appendChild(coverProxy);
        gsap.set(coverProxy, {
          autoAlpha: 0,
          left: "25%",
          y: 34,
          z: -80,
          scale: 0.88,
          rotationX: 16,
          rotationY: -5,
          rotationZ: -1.2,
          transformPerspective: 1450,
          transformOrigin: "0% 50%",
        });
        // Chrome can paint the front texture through the reverse side of a rapidly
        // rotating 3D layer for a frame. Keep the reverse explicitly hidden until
        // the leaf is edge-on, then hand the visible face over at the spine.
        gsap.set(coverBack, { autoAlpha: 0 });

        // Prepare the first spread behind the proxy before anything is painted. The
        // proxy remains the only visible leaf until the opening starts, preventing
        // PageFlip's hard-cover geometry from ever appearing mid-transition.
        const firstSpreadReady = waitForFlip(instance, 1000);
        (instance as PageFlip & { turnToNextPage: () => void }).turnToNextPage();
        await nextPaint();

        await tween(coverProxy, {
          autoAlpha: 1,
          y: 0,
          z: 0,
          scale: 1,
          rotationX: 8,
          rotationY: -1.5,
          rotationZ: 0,
          duration: 0.72,
          ease: "power3.out",
        });
        await tween(".book-prelude__invitation", { autoAlpha: 1, y: 0, duration: 0.18, ease: "sine.out" });

        // `turnToNextPage` is animated even though it sounds instantaneous. Do not
        // reveal its renderer until that hidden hard-cover turn has completely
        // settled; otherwise its intermediate canvas appears as oversized panels.
        await firstSpreadReady;
        if (cancelled) return;

        // Keep every leaf moving in the same direction with no dead frames between
        // turns. A consistent lower-corner pull reads as one continuous hand-made
        // motion, while the longer travel lets PageFlip render the paper curvature.
        bookElement.classList.add("is-opening");
        await tween(coverProxy, {
          left: "49.2%",
          rotationY: -89,
          rotationZ: -0.18,
          duration: 0.36,
          ease: "power2.in",
          transformOrigin: "0% 50%",
        });
        if (cancelled) return;

        // At the edge-on frame, retire the cover artwork before the browser can show
        // a mirrored back. The first page takes over the reverse face and the settled
        // spread is revealed behind it, so the right page appears naturally from the
        // spine rather than popping in after the turn.
        gsap.set(coverFront, { autoAlpha: 0 });
        gsap.set(coverBack, { autoAlpha: 1 });
        bookElement.classList.remove("is-cover-ready");
        const wrapper = bookElement.querySelector<HTMLElement>(".stf__wrapper");
        if (wrapper) {
          gsap.set(wrapper, { autoAlpha: 1 });
        }
        gsap.set(coverProxy, { rotationY: -91 });
        await tween(coverProxy, {
          left: "50%",
          rotationY: -180,
          rotationZ: -0.35,
          duration: 0.4,
          ease: "power2.out",
          transformOrigin: "0% 50%",
        });
        if (cancelled) return;
        coverProxy.remove();
        bookElement.classList.remove("is-opening");
        bookElement.classList.add("is-open");

        for (let turn = 1; turn < 4; turn += 1) {
          if (cancelled) return;
          const flipComplete = waitForFlip(instance);
          instance.flipNext("bottom");
          await flipComplete;
        }
        if (cancelled) return;
        // Let the completed two-page spread register before entering the hero.
        await wait(560);
        document.documentElement.classList.add("prelude-revealing");
        gsap.to(".book-prelude__invitation", { autoAlpha: 0, y: -8, duration: 0.24, ease: "sine.in" });
        gsap.to(document.querySelectorAll(".hero, .hero-booking"), { autoAlpha: 1, scale: 1, duration: 0.9, ease: "power2.out", delay: 0.08 });
        await tween(bookElement, { scale: 1.16, rotationX: 1, rotationY: 0, y: 0, z: 24, autoAlpha: 0, duration: 0.9, ease: "power2.inOut" });
        await tween(rootElement, { autoAlpha: 0, duration: 0.24, ease: "sine.out" });
        window.clearTimeout(failSafe);
        release();
      } catch (error) {
        console.error("Book prelude could not start", error);
        window.clearTimeout(failSafe);
        release();
      }
    };

    void play();
    return () => {
      cancelled = true;
      window.clearTimeout(failSafe);
      pageFlip?.destroy();
      coverProxy?.remove();
      bookElement.classList.remove("is-cover-ready", "is-opening", "is-open");
      bookElement.replaceChildren();
      context.revert();
      document.documentElement.classList.remove("prelude-active", "prelude-revealing");
    };
  }, []);

  if (!visible) return null;
  return (
    <div ref={root} className="book-prelude" role="dialog" aria-label="Opening the Blanket story">
      <div className="book-prelude__mist" aria-hidden="true" />
      <div className="book-prelude__bokeh" aria-hidden="true" />
      <div ref={stage} className="book-prelude__stage" aria-hidden="true">
        <div ref={book} className="book-prelude__book" />
        <div ref={templates} className="book-prelude__templates">
          <div className="book-prelude__sheet book-prelude__cover" data-density="hard">
            <span className="book-prelude__cover-corner book-prelude__cover-corner--a" />
            <span className="book-prelude__cover-corner book-prelude__cover-corner--b" />
            <span className="book-prelude__rule" />
            <span className="book-prelude__cover-logo"><Logo /></span>
            <span className="book-prelude__subtitle">The world beneath the mist</span>
            <span className="book-prelude__edition">A nature-led story</span>
          </div>
          {storyPages.map((page, index) => (
            <div className="book-prelude__sheet book-prelude__image-page" key={page.title}>
              <Image src={page.image} alt="" fill priority={index < 2} loading={index < 2 ? "eager" : "lazy"} sizes="(max-width: 700px) 46vw, 500px" style={{ objectPosition: page.position ?? "center" }} />
              <span className="book-prelude__image-veil" />
              <p><small>{page.eyebrow}</small><strong>{page.title}</strong></p>
            </div>
          ))}
          <div className="book-prelude__sheet book-prelude__final-page book-prelude__final-page--spread-left">
            <Image src={img.stayDaysExteriorDrone} alt="" fill sizes="(max-width: 700px) 92vw, 1000px" />
            <span className="book-prelude__image-veil" />
          </div>
          <div className="book-prelude__sheet book-prelude__final-page book-prelude__final-page--spread-right">
            <Image src={img.stayDaysExteriorDrone} alt="" fill sizes="(max-width: 700px) 92vw, 1000px" />
            <span className="book-prelude__image-veil" />
            <p><small>Thekkady · Forest &amp; wildlife</small><strong>Blanket Days Resort &amp; Spa</strong></p>
          </div>
        </div>
      </div>
      <p className="book-prelude__invitation">Your story is about to begin</p>
    </div>
  );
}
