import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';

@Component({
    selector: 'app-nav',
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './nav.html',
    styleUrl: './nav.scss'
})
export class Nav {
    protected readonly links = [
        { id: 'about', label: 'About' },
        { id: 'experience', label: 'Experience' },
        { id: 'skills', label: 'Skills' },
        { id: 'projects', label: 'Projects' }
    ];
    protected readonly scrolled = signal(false);
    protected readonly active = signal('');

    constructor() {
        const destroyRef = inject(DestroyRef);

        afterNextRender(() => {
            const onScroll = () => this.scrolled.set(window.scrollY > 8);
            onScroll();
            window.addEventListener('scroll', onScroll, { passive: true });

            // Highlights the link of the section crossing the middle of the viewport.
            const observer = new IntersectionObserver(
                (entries) => {
                    for (const entry of entries) {
                        if (entry.isIntersecting) this.active.set(entry.target.id);
                    }
                },
                { rootMargin: '-45% 0px -50% 0px' }
            );
            for (const id of ['top', ...this.links.map((l) => l.id), 'interests', 'contact']) {
                const section = document.getElementById(id);
                if (section) observer.observe(section);
            }

            destroyRef.onDestroy(() => {
                window.removeEventListener('scroll', onScroll);
                observer.disconnect();
            });
        });
    }
}
