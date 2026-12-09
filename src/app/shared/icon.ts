import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type IconName =
    | 'linkedin'
    | 'github'
    | 'lock'
    | 'book'
    | 'globe'
    | 'mail'
    | 'arrow-up-right'
    | 'arrow-down'
    | 'arrow-up'
    | 'copy'
    | 'check'
    | 'map-pin'
    | 'briefcase'
    | 'graduation';

/** Inline SVG icons: brand marks are filled, UI icons are stroked (Lucide style). */
@Component({
    selector: 'app-icon',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { 'aria-hidden': 'true' },
    styles: `
        :host {
            display: inline-flex;
            width: 1em;
            height: 1em;
            flex-shrink: 0;
        }
        svg {
            width: 100%;
            height: 100%;
        }
    `,
    template: `
        @switch (name()) {
            @case ('github') {
                <svg viewBox="0 0 24 24" fill="currentColor">
                    <path
                        d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3" />
                </svg>
            }
            @case ('linkedin') {
                <svg viewBox="0 0 24 24" fill="currentColor">
                    <path
                        d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zm1.78 13.02H3.56V9h3.56v11.45zM22.22 0H1.77C.8 0 0 .77 0 1.73v20.54C0 23.23.8 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
                </svg>
            }
            @default {
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round">
                    @switch (name()) {
                        @case ('mail') {
                            <rect width="20" height="16" x="2" y="4" rx="2" />
                            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        }
                        @case ('arrow-up-right') {
                            <path d="M7 7h10v10" />
                            <path d="M7 17 17 7" />
                        }
                        @case ('arrow-down') {
                            <path d="M12 5v14" />
                            <path d="m19 12-7 7-7-7" />
                        }
                        @case ('arrow-up') {
                            <path d="m5 12 7-7 7 7" />
                            <path d="M12 19V5" />
                        }
                        @case ('copy') {
                            <rect width="14" height="14" x="8" y="8" rx="2" />
                            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                        }
                        @case ('lock') {
                            <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        }
                        @case ('book') {
                            <path d="M12 7v14" />
                            <path
                                d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
                        }
                        @case ('globe') {
                            <circle cx="12" cy="12" r="10" />
                            <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                            <path d="M2 12h20" />
                        }
                        @case ('check') {
                            <path d="M20 6 9 17l-5-5" />
                        }
                        @case ('map-pin') {
                            <path d="M20 10c0 5-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 15 4 10a8 8 0 0 1 16 0" />
                            <circle cx="12" cy="10" r="3" />
                        }
                        @case ('briefcase') {
                            <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                            <rect width="20" height="14" x="2" y="6" rx="2" />
                        }
                        @case ('graduation') {
                            <path
                                d="M21.42 10.92a1 1 0 0 0-.02-1.84L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0z" />
                            <path d="M22 10v6" />
                            <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
                        }
                    }
                </svg>
            }
        }
    `
})
export class Icon {
    readonly name = input.required<IconName>();
}
