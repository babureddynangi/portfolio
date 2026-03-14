declare module "gsap-trial/SplitText" {
  export class SplitText {
    constructor(target: any, vars?: any);
    revert(): void;
    chars: HTMLElement[];
    words: HTMLElement[];
    lines: HTMLElement[];
  }
}
