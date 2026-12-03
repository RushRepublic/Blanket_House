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
  };

  export class PageFlip {
    constructor(element: HTMLElement, settings: PageFlipSettings);
    loadFromHTML(elements: NodeListOf<HTMLElement> | HTMLElement[]): void;
    flipNext(corner?: PageFlipCorner): void;
    destroy(): void;
  }
}
