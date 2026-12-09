import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

/** Counts a number up from 0 the first time the element scrolls into view. */
@Directive({ selector: '[countUp]' })
export class CountUp {
    readonly countUp = input.required<number>();

    constructor() {
        const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
        let observer: IntersectionObserver | undefined;

        afterNextRender(() => {
            if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

            const target = this.countUp();
            element.textContent = '0';
            observer = new IntersectionObserver(
                ([entry]) => {
                    if (!entry.isIntersecting) return;
                    observer?.disconnect();
                    const duration = 1400;
                    const start = performance.now();
                    const tick = (now: number) => {
                        const t = Math.min((now - start) / duration, 1);
                        const eased = 1 - Math.pow(1 - t, 4);
                        element.textContent = String(Math.round(target * eased));
                        if (t < 1) requestAnimationFrame(tick);
                    };
                    requestAnimationFrame(tick);
                },
                { threshold: 0.6 }
            );
            observer.observe(element);
        });

        inject(DestroyRef).onDestroy(() => observer?.disconnect());
    }
}
