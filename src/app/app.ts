import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { profile } from '../content/profile';
import { currentJob, currentRole } from './lib/career';
import { About } from './sections/about/about';
import { Contact } from './sections/contact/contact';
import { Experience } from './sections/experience/experience';
import { Hero } from './sections/hero/hero';
import { Interests } from './sections/interests/interests';
import { Nav } from './sections/nav/nav';
import { Projects } from './sections/projects/projects';
import { Skills } from './sections/skills/skills';

@Component({
    selector: 'app-root',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [Nav, Hero, About, Experience, Skills, Projects, Interests, Contact],
    template: `
        <div class="scroll-progress" aria-hidden="true"></div>
        <div class="grain" aria-hidden="true"></div>
        <a class="skip-link" href="#about">Skip to content</a>
        <app-nav />
        <main>
            <app-hero />
            <app-about />
            <app-experience />
            <app-skills />
            <app-projects />
            <app-interests />
        </main>
        <app-contact />
    `,
    styles: `
        .skip-link {
            position: fixed;
            top: 0.75rem;
            left: 0.75rem;
            z-index: 300;
            padding: 0.5rem 1rem;
            border-radius: 999px;
            background: #fff;
            color: #000;
            transform: translateY(-200%);
        }
        .skip-link:focus {
            transform: none;
        }
    `
})
export class App {
    constructor() {
        const role = currentJob?.current && currentRole ? currentRole.title : 'Software Engineer';
        inject(Title).setTitle(`${profile.name} — ${role}`);
    }
}
