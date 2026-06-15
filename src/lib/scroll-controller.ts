import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type AnimationCallback = (progress: number, direction: 1 | -1) => void;

interface ScrollSection {
  id: string;
  element: HTMLElement;
  pinned: boolean;
  duration: number;
  onProgress?: AnimationCallback;
  onEnter?: () => void;
  onLeave?: () => void;
}

class ScrollController {
  private sections: Map<string, ScrollSection> = new Map();
  private triggers: ScrollTrigger[] = [];

  registerSection(section: ScrollSection): void {
    this.sections.set(section.id, section);

    if (section.pinned) {
      const trigger = ScrollTrigger.create({
        trigger: section.element,
        start: 'top top',
        end: `+=${section.duration}vh`,
        pin: true,
        pinSpacing: true,
        scrub: section.onProgress ? 1.2 : false,
        onUpdate: (self) => {
          if (section.onProgress) {
            section.onProgress(self.progress, self.direction as 1 | -1);
          }
        },
        onEnter: section.onEnter,
        onLeave: section.onLeave,
        onLeaveBack: section.onEnter,
      });
      this.triggers.push(trigger);
    }
  }

  destroy(): void {
    this.triggers.forEach((t) => t.kill());
    this.sections.clear();
  }
}

export const scrollController = new ScrollController();
