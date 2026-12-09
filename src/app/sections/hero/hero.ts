import { ChangeDetectionStrategy, Component, afterNextRender, signal } from '@angular/core';
import { profile } from '../../../content/profile';
import { skillGroups } from '../../../content/skills';
import { currentJob, currentRole, yearsOfExperience } from '../../lib/career';
import { Icon } from '../../shared/icon';
import { Spotlight } from '../../shared/spotlight.directive';

function greetingFor(hour: number): string {
    if (hour >= 4 && hour < 12) return 'Good morning';
    if (hour >= 12 && hour < 18) return 'Good afternoon';
    return 'Good evening';
}

@Component({
    selector: 'app-hero',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [Icon, Spotlight],
    templateUrl: './hero.html',
    styleUrl: './hero.scss'
})
export class Hero {
    protected readonly profile = profile;
    protected readonly job = currentJob;
    protected readonly role = currentRole;
    protected readonly years = yearsOfExperience();
    protected readonly mainStack = currentJob?.stack.slice(0, 2).join(' · ');
    protected readonly firstName = profile.name.split(' ')[0];
    protected readonly lastName = profile.name.split(' ').slice(1).join(' ');
    /** Skill marquee below the hero; the list is doubled so the loop is seamless. */
    protected readonly marquee = skillGroups.flatMap((g) => g.skills);

    /** Prerendered as a neutral greeting, then personalised to the visitor's local time. */
    protected readonly greeting = signal('Hi there');

    constructor() {
        afterNextRender(() => this.greeting.set(greetingFor(new Date().getHours())));
    }
}
