import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

let observer: IntersectionObserver | undefined;

function sharedObserver(): IntersectionObserver {
    observer ??= new IntersectionObserver(
        (entries) => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer!.unobserve(entry.target);
                }
            }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );
    return observer;
}

/**
 * Fades and lifts an element into view the first time it scrolls into the viewport.
 * Elements stay visible if JavaScript never runs, and reduced-motion users get no motion (see styles/_effects.scss).
 *
 *   <div reveal></div>
 *   <div reveal [revealDelay]="120"></div>
 */
@Directive({
    selector: '[reveal]',
    host: {
        class: 'reveal',
        '[style.--reveal-delay.ms]': 'revealDelay()'
    }
})
export class Reveal {
    readonly revealDelay = input(0);

    constructor() {
        const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
        afterNextRender(() => sharedObserver().observe(element));
        inject(DestroyRef).onDestroy(() => observer?.unobserve(element));
    }
}
