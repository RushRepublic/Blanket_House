"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { PageFlip } from "page-flip";
import { moments } from "@/content/site";

type GalleryItem = { image: StaticImageData; alt: string };

export default function Moments() {
  const bookRef = useRef<HTMLDivElement>(null);
  const templatesRef = useRef<HTMLDivElement>(null);
  const pageFlipRef = useRef<PageFlip | null>(null);
  const [pageIndex, setPageIndex] = useState(0);
  const [ready, setReady] = useState(false);
  // Phones show one page at a time (PageFlip "portrait"); wider screens show a two-page spread.
  const [portrait, setPortrait] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const galleryItems = useMemo(() => moments.flat() as GalleryItem[], []);
  const pages = useMemo(
    () => Array.from({ length: Math.ceil(galleryItems.length / 2) }, (_, index) => galleryItems.slice(index * 2, index * 2 + 2)),
    [galleryItems],
  );

  const unit = portrait ? 1 : 2;
  const spreadCount = Math.ceil(pages.length / unit);
  const spreadIndex = Math.min(Math.floor(pageIndex / unit), spreadCount - 1);

  useEffect(() => {
    const book = bookRef.current;
    const templates = templatesRef.current;
    if (!book || !templates) return;

    const pageNodes = Array.from(templates.children).map((page) => page.cloneNode(true) as HTMLElement);
    book.replaceChildren(...pageNodes);

    const isMobile = window.matchMedia("(max-width: 640px)").matches;

    const flipbook = new PageFlip(book, {
      // 4:5 pages. PageFlip goes single-page when the stage is narrower than 2 x minWidth, so the
      // phone minWidth (330) is above half of any phone-sized stage and desktop (280) is unaffected.
      width: 400,
      height: 500,
      size: "stretch",
      minWidth: isMobile ? 330 : 280,
      maxWidth: 520,
      minHeight: isMobile ? 250 : 350,
      maxHeight: 650,
      showCover: false,
      usePortrait: isMobile,
      mobileScrollSupport: false,
      flippingTime: 1050,
      drawShadow: true,
      maxShadowOpacity: 0.72,
      // The wrapper owns the responsive dimensions. Letting PageFlip resize its parent makes
      // each page claim the mobile viewport width, so a two-page spread overflows to the right.
      autoSize: false,
      startZIndex: 10,
      clickEventForward: true,
      useMouseEvents: true,
      swipeDistance: 24,
      showPageCorners: true,
      disableFlipByClick: true,
    });

    flipbook.loadFromHTML(pageNodes);
    flipbook.on("flip", (event) => setPageIndex(Number(event.data) || 0));
    const syncOrientation = () => setPortrait(flipbook.getOrientation() === "portrait");
    flipbook.on("changeOrientation", syncOrientation);
    syncOrientation();
    // PageFlip calls preventDefault() on touchstart, which stops touch screens from ever
    // generating a "click" on the photos. Pointer events are unaffected, so a tap is detected
    // here directly: a press and release in nearly the same spot and time, on a photo, that
    // isn't a drag to turn the page.
    let tapStart: { x: number; y: number; time: number; id: number } | null = null;
    const photoAt = (target: EventTarget | null) => (target as HTMLElement | null)?.closest<HTMLElement>("[data-gallery-index]") ?? null;
    const onPointerDown = (event: PointerEvent) => {
      tapStart = { x: event.clientX, y: event.clientY, time: Date.now(), id: event.pointerId };
    };
    const onPointerUp = (event: PointerEvent) => {
      const start = tapStart;
      tapStart = null;
      if (!start || start.id !== event.pointerId) return;
      if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > 10 || Date.now() - start.time > 600) return;
      const photo = photoAt(event.target);
      if (!photo) return;
      const index = Number(photo.dataset.galleryIndex);
      if (Number.isInteger(index)) setLightboxIndex(index);
    };
    const cancelTap = () => { tapStart = null; };
    book.addEventListener("pointerdown", onPointerDown, true);
    book.addEventListener("pointerup", onPointerUp, true);
    book.addEventListener("pointercancel", cancelTap, true);
    pageFlipRef.current = flipbook;
    setReady(true);

    return () => {
      pageFlipRef.current = null;
      setReady(false);
      book.removeEventListener("pointerdown", onPointerDown, true);
      book.removeEventListener("pointerup", onPointerUp, true);
      book.removeEventListener("pointercancel", cancelTap, true);
      try {
        flipbook.destroy();
      } catch {
        // Fast refresh can remove generated DOM before the library cleans itself up.
      }
      book.replaceChildren();
    };
  }, [pages]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowLeft") setLightboxIndex((current) => current === null ? null : (current - 1 + galleryItems.length) % galleryItems.length);
      if (event.key === "ArrowRight") setLightboxIndex((current) => current === null ? null : (current + 1) % galleryItems.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [galleryItems.length, lightboxIndex]);

  // The book ignores programmatic flips that don't start on a page corner while
  // disableFlipByClick is on (which keeps a photo tap from turning the page). Backward flips in
  // single-page mode start mid-book, so they were being dropped. The flip starts synchronously,
  // so the setting can be lifted just for the duration of the call.
  const flipFromControls = (action: (book: PageFlip) => void) => {
    const book = pageFlipRef.current;
    if (!book) return;
    const settings = book.getSettings();
    const previous = settings.disableFlipByClick;
    settings.disableFlipByClick = false;
    try {
      action(book);
    } finally {
      settings.disableFlipByClick = previous;
    }
  };
  const previousSpread = () => flipFromControls((book) => book.flipPrev("bottom"));
  const nextSpread = () => flipFromControls((book) => book.flipNext("bottom"));

  return (
    <section
      id="moments"
      className="moments dark"
      aria-labelledby="moments-title"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") previousSpread();
        if (event.key === "ArrowRight") nextSpread();
      }}
    >
      <div className="moments__head moments__head-inner">
        <p className="eyebrow eyebrow--gold">Chapter IV · A day that belongs to you</p>
        <h2 id="moments-title" className="moments__title">From first light to <em>lantern glow</em></h2>
        <p className="moments__sub">Four moments at a time. Turn the pages and let the day unfold.</p>
      </div>

      <div className={`moments-book ${ready ? "is-ready" : ""}`}>
        <div className="moments-book__halo" aria-hidden="true" />
        <div ref={bookRef} className="moments-book__stage" aria-label="Interactive photo album" />
      </div>

      <div ref={templatesRef} className="moments-book__templates" aria-hidden="true">
        {pages.map((page, pageNumber) => (
          <div className="moments-book__page" key={pageNumber}>
            <div className="moments-book__paper">
              {page.map((item, imageIndex) => (
                <figure className="moments-book__photo" key={item.alt} data-gallery-index={pageNumber * 2 + imageIndex}>
                  <Image src={item.image} alt={item.alt} fill sizes="(max-width: 700px) 45vw, 40vw" className="moments-book__image" />
                  <figcaption><span>{String(pageNumber * 2 + imageIndex + 1).padStart(2, "0")}</span>{item.alt}</figcaption>
                </figure>
              ))}
              <span className="moments-book__folio">{String(pageNumber + 1).padStart(2, "0")}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="moments-book__controls" aria-label="Gallery controls">
        <button type="button" onClick={previousSpread} disabled={spreadIndex === 0} aria-label="Previous gallery spread"><span aria-hidden="true">←</span> Previous</button>
        <div className="moments-book__progress">
          {Array.from({ length: spreadCount }, (_, index) => (
            <button type="button" key={index} className={index === spreadIndex ? "is-active" : ""} aria-label={`Open gallery spread ${index + 1}`} aria-current={index === spreadIndex ? "page" : undefined} onClick={() => flipFromControls((book) => book.flip(index * unit, "bottom"))} />
          ))}
          <span>{String(spreadIndex + 1).padStart(2, "0")} / {String(spreadCount).padStart(2, "0")}</span>
        </div>
        <button type="button" onClick={nextSpread} disabled={spreadIndex === spreadCount - 1} aria-label="Next gallery spread">Next <span aria-hidden="true">→</span></button>
      </div>
      <p className="moments-book__hint">Drag a page corner to turn · Click a photograph to enlarge</p>

      {lightboxIndex !== null && (
        <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label="Gallery image viewer" onMouseDown={(event) => { if (event.target === event.currentTarget) setLightboxIndex(null); }}>
          <button type="button" className="gallery-lightbox__close" onClick={() => setLightboxIndex(null)} aria-label="Close image viewer">×</button>
          <button type="button" className="gallery-lightbox__nav gallery-lightbox__nav--prev" onClick={() => setLightboxIndex((lightboxIndex - 1 + galleryItems.length) % galleryItems.length)} aria-label="Previous image">←</button>
          <figure className="gallery-lightbox__figure">
            <div className="gallery-lightbox__image-wrap">
              <Image src={galleryItems[lightboxIndex].image} alt={galleryItems[lightboxIndex].alt} fill sizes="100vw" className="gallery-lightbox__image" priority />
            </div>
            <figcaption>
              <span>{String(lightboxIndex + 1).padStart(2, "0")} / {String(galleryItems.length).padStart(2, "0")}</span>
              {galleryItems[lightboxIndex].alt}
            </figcaption>
          </figure>
          <button type="button" className="gallery-lightbox__nav gallery-lightbox__nav--next" onClick={() => setLightboxIndex((lightboxIndex + 1) % galleryItems.length)} aria-label="Next image">→</button>
        </div>
      )}
    </section>
  );
}
