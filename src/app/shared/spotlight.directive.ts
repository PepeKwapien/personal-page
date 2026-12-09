import { Directive, ElementRef, inject } from '@angular/core';

/**
 * Tracks the pointer inside the element and exposes its position as `--mx` / `--my`,
 * which `.spotlight` (styles/_effects.scss) uses to draw a soft glow that follows the cursor.
 */
@Directive({
    selector: '[spotlight]',
    host: {
        class: 'spotlight',
        '(pointermove)': 'track($event)'
    }
})
export class Spotlight {
    private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

    protected track(event: PointerEvent): void {
        const rect = this.element.getBoundingClientRect();
        this.element.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        this.element.style.setProperty('--my', `${event.clientY - rect.top}px`);
    }
}
