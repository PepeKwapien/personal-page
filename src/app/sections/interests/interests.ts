import { ChangeDetectionStrategy, Component } from '@angular/core';
import { interests } from '../../../content/interests';
import { Reveal } from '../../shared/reveal.directive';

@Component({
    selector: 'app-interests',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [Reveal],
    template: `
        <section id="interests" class="section">
            <div class="container layout">
                <figure class="photo" reveal>
                    <img src="images/cat.webp" alt="Paweł relaxing on the couch with a tabby cat" loading="lazy" />
                </figure>

                <div>
                    <header class="section-head" reveal>
                        <span class="eyebrow">Beyond the code</span>
                        <h2 class="section-title">When I'm not shipping features…</h2>
                        <p class="section-lead">…you'll probably find me doing one of these.</p>
                    </header>

                    <ul class="items">
                        @for (interest of interests; track interest.label) {
                            <li class="item" reveal [revealDelay]="$index * 60">
                                <span class="emoji" aria-hidden="true">{{ interest.emoji }}</span>
                                {{ interest.label }}
                            </li>
                        }
                    </ul>
                </div>
            </div>
        </section>
    `,
    styles: `
        .layout {
            display: grid;
            grid-template-columns: 0.8fr 1.2fr;
            gap: clamp(2.5rem, 7vw, 6rem);
            align-items: center;
        }

        .photo {
            position: relative;
            aspect-ratio: 1;
            overflow: hidden;
            border-radius: var(--radius);
            border: 1px solid var(--border);
            transform: rotate(-2deg);
            transition: transform 0.6s var(--ease-out);
            box-shadow: 0 30px 80px -30px rgb(0 0 0 / 0.8);

            &:hover {
                transform: rotate(0deg) scale(1.02);
            }

            img {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }
        }

        .items {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(min(100%, 15rem), 1fr));
            gap: 0.75rem;
        }

        .item {
            display: flex;
            align-items: center;
            gap: 0.85rem;
            padding: 0.85rem 1rem;
            font-size: 0.95rem;
            color: var(--text-muted);
            background: var(--surface);
            border: 1px solid var(--border);
            border-radius: var(--radius-sm);
            transition:
                border-color 0.2s,
                color 0.2s,
                background-color 0.2s;

            &:hover {
                color: var(--text);
                border-color: var(--border-strong);
                background: var(--surface-hover);
            }

            &:hover .emoji {
                transform: scale(1.2) rotate(-10deg);
            }
        }

        .emoji {
            display: grid;
            place-items: center;
            flex-shrink: 0;
            width: 2.25rem;
            height: 2.25rem;
            font-size: 1.15rem;
            border-radius: 9px;
            background: rgb(255 255 255 / 0.05);
            transition: transform 0.4s var(--ease-out);
        }

        @media (max-width: 800px) {
            .layout {
                grid-template-columns: 1fr;
            }

            .photo {
                max-width: 320px;
            }
        }
    `
})
export class Interests {
    protected readonly interests = interests;
}
