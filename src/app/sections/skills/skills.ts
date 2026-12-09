import { ChangeDetectionStrategy, Component } from '@angular/core';
import { skillGroups } from '../../../content/skills';
import { Reveal } from '../../shared/reveal.directive';
import { Spotlight } from '../../shared/spotlight.directive';

@Component({
    selector: 'app-skills',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [Reveal, Spotlight],
    template: `
        <section id="skills" class="section">
            <div class="container">
                <header class="section-head" reveal>
                    <span class="eyebrow">Skills</span>
                    <h2 class="section-title">My toolbox</h2>
                    <p class="section-lead">The technologies I reach for daily, and a few I've shipped with along the way.</p>
                </header>

                <div class="groups">
                    @for (group of groups; track group.title) {
                        <article class="card group" [class.focus]="group.focus" spotlight reveal [revealDelay]="$index * 90">
                            <h3>
                                <span class="index">0{{ $index + 1 }}</span
                                >{{ group.title }}
                            </h3>
                            @if (group.note) {
                                <p class="note">{{ group.note }}</p>
                            }
                            <ul class="chips">
                                @for (skill of group.skills; track skill) {
                                    <li class="chip">{{ skill }}</li>
                                }
                            </ul>
                        </article>
                    }
                </div>
            </div>
        </section>
    `,
    styles: `
        .groups {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
        }

        .group {
            padding: clamp(1.25rem, 3vw, 1.75rem);

            &:hover {
                border-color: var(--border-strong);
            }

            h3 {
                display: flex;
                align-items: baseline;
                gap: 0.75rem;
                margin-bottom: 1.25rem;
                font-size: 1.15rem;
                letter-spacing: -0.02em;
            }
        }

        .focus {
            grid-column: 1 / -1;
            border-color: rgb(124 140 255 / 0.35);
            background: radial-gradient(80% 140% at 0% 0%, rgb(124 140 255 / 0.12), transparent 60%), var(--surface);

            h3 {
                margin-bottom: 0.5rem;
            }

            &:hover {
                border-color: rgb(124 140 255 / 0.55);
            }
        }

        .note {
            max-width: 42rem;
            margin-bottom: 1.25rem;
            font-size: 0.95rem;
            color: var(--text-muted);
        }

        .index {
            font-family: var(--font-mono);
            font-size: 0.75rem;
            font-weight: 400;
            letter-spacing: 0;
            color: var(--accent);
        }

        .chip {
            font-size: 0.875rem;
            padding: 0.4rem 0.85rem;
            color: var(--text);
        }

        @media (max-width: 700px) {
            .groups {
                grid-template-columns: 1fr;
            }
        }
    `
})
export class Skills {
    protected readonly groups = skillGroups;
}
