declare module "locomotive-scroll" {
  interface LocomotiveScrollOptions {
    el?: HTMLElement;
    name?: string;
    offset?:
      | [number, string]
      | [string, number]
      | [string, string]
      | [number, number];
    repeat?: boolean;
    smooth?: boolean;
    initPosition?: { x: number; y: number };
    direction?: "vertical" | "horizontal";
    lerp?: number;
    getDirection?: boolean;
    getSpeed?: boolean;
    class?: string;
    initClass?: string;
    scrollingClass?: string;
    draggingClass?: string;
    smoothClass?: string;
    scrollbarContainer?: HTMLElement | false;
    scrollbarClass?: string;
    multiplier?: number;
    firefoxMultiplier?: number;
    touchMultiplier?: number;
    scrollFromAnywhere?: boolean;
    gestureDirection?: "vertical" | "horizontal" | "both";
    reloadOnContextChange?: boolean;
    resetNativeScroll?: boolean;
    smartphone?: {
      smooth?: boolean;
      direction?: "vertical" | "horizontal" | "both";
      inertia?: number;
    };
    tablet?: {
      smooth?: boolean;
      direction?: "vertical" | "horizontal" | "both";
      inertia?: number;
    };
  }

  interface LocomotiveScrollEvents {
    scroll: (args: any) => void;
    call: (func: string | Array<string>) => void;
  }

  interface ScrollToOptions {
    offset?: number;
    callback?: () => void;
    duration?: number;
    easing?: [number, number, number, number];
    disableLerp?: boolean;
  }

  export default class LocomotiveScroll {
    constructor(options?: LocomotiveScrollOptions);

    destroy(): void;
    update(): void;
    stop(): void;
    start(): void;
    scrollTo(
      target: HTMLElement | string | number,
      options?: ScrollToOptions
    ): void;
    on<K extends keyof LocomotiveScrollEvents>(
      event: K,
      callback: LocomotiveScrollEvents[K]
    ): void;
    raf(time: number): void;
  }
}
