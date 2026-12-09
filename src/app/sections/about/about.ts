import { ChangeDetectionStrategy, Component } from '@angular/core';
import { experience } from '../../../content/experience';
import { profile } from '../../../content/profile';
import { projects } from '../../../content/projects';
import { currentJob, currentRole, humanList, yearsOfExperience } from '../../lib/career';
import { CountUp } from '../../shared/count-up.directive';
import { Icon } from '../../shared/icon';
import { Reveal } from '../../shared/reveal.directive';

/** How many of the current job's stack items the About intro names. */
const ABOUT_STACK_LIMIT = 4;

@Component({
    selector: 'app-about',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [Icon, Reveal, CountUp],
    templateUrl: './about.html',
    styleUrl: './about.scss'
})
export class About {
    protected readonly profile = profile;
    protected readonly job = currentJob;
    protected readonly role = currentRole;
    /**
     * `, where I work mostly with A, B, C and D`, or nothing while the current job has no stack listed.
     * Only the first few stack items are named (the timeline shows them all), so order a job's stack by importance.
     */
    protected readonly stackClause = currentJob?.stack.length
        ? `, where I work mostly with ${humanList(currentJob.stack.slice(0, ABOUT_STACK_LIMIT))}`
        : '';

    protected readonly stats = [
        { value: yearsOfExperience(), suffix: '+', label: 'Years of experience' },
        { value: experience.length, suffix: '', label: 'Companies' },
        { value: projects.length, suffix: '', label: 'Public projects' }
    ];
}
