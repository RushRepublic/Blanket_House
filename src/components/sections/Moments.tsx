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
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const galleryItems = useMemo(() => moments.flat() as GalleryItem[], []);
  const pages = useMemo(
    () => Array.from({ length: Math.ceil(galleryItems.length / 2) }, (_, index) => galleryItems.slice(index * 2, index * 2 + 2)),
    [galleryItems],
  );

  const spreadCount = Math.ceil(pages.length / 2);
  const spreadIndex = Math.min(Math.floor(pageIndex / 2), spreadCount - 1);

  useEffect(() => {
    const book = bookRef.current;
    const templates = templatesRef.current;
    if (!book || !templates) return;

    const pageNodes = Array.from(templates.children).map((page) => page.cloneNode(true) as HTMLElement);
    book.replaceChildren(...pageNodes);

    const isMobile = window.matchMedia("(max-width: 640px)").matches;

    const flipbook = new PageFlip(book, {
      width: isMobile ? 180 : 520,
      height: isMobile ? 225 : 650,
      size: "stretch",
      minWidth: isMobile ? 100 : 280,
      maxWidth: isMobile ? 240 : 520,
      minHeight: isMobile ? 125 : 350,
      maxHeight: isMobile ? 300 : 650,
      showCover: false,
      usePortrait: false,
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
    const openPhoto = (event: MouseEvent) => {
      const photo = (event.target as HTMLElement).closest<HTMLElement>("[data-gallery-index]");
      if (!photo) return;
      const index = Number(photo.dataset.galleryIndex);
      if (Number.isInteger(index)) setLightboxIndex(index);
    };
    book.addEventListener("click", openPhoto);
    pageFlipRef.current = flipbook;
    setReady(true);

    return () => {
      pageFlipRef.current = null;
      setReady(false);
      book.removeEventListener("click", openPhoto);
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

  const previousSpread = () => pageFlipRef.current?.flipPrev("bottom");
  const nextSpread = () => pageFlipRef.current?.flipNext("bottom");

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
            <button type="button" key={index} className={index === spreadIndex ? "is-active" : ""} aria-label={`Open gallery spread ${index + 1}`} aria-current={index === spreadIndex ? "page" : undefined} onClick={() => pageFlipRef.current?.flip(index * 2, "bottom")} />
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
