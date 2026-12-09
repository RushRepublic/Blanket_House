declare module "page-flip" {
  type PageFlipCorner = "top" | "bottom";

  type PageFlipSettings = {
    width: number;
    height: number;
    size?: "fixed" | "stretch";
    minWidth?: number;
    maxWidth?: number;
    minHeight?: number;
    maxHeight?: number;
    maxShadowOpacity?: number;
    showCover?: boolean;
    mobileScrollSupport?: boolean;
    usePortrait?: boolean;
    flippingTime?: number;
    drawShadow?: boolean;
    autoSize?: boolean;
    startPage?: number;
    startZIndex?: number;
    clickEventForward?: boolean;
    useMouseEvents?: boolean;
    swipeDistance?: number;
    showPageCorners?: boolean;
    disableFlipByClick?: boolean;
  };

  export class PageFlip {
    constructor(element: HTMLElement, settings: PageFlipSettings);
    loadFromHTML(elements: NodeListOf<HTMLElement> | HTMLElement[]): void;
    flipNext(corner?: PageFlipCorner): void;
    flipPrev(corner?: PageFlipCorner): void;
    flip(page: number, corner?: PageFlipCorner): void;
    on(eventName: string, callback: (event: { data: number | string | boolean | object; object: PageFlip }) => void): PageFlip;
    off(eventName: string): void;
    getOrientation(): "portrait" | "landscape";
    getSettings(): PageFlipSettings;
    destroy(): void;
  }
}
