import { ChangeDetectionStrategy, Component } from '@angular/core';
import { jobs } from '../../lib/career';
import { Reveal } from '../../shared/reveal.directive';
import { Spotlight } from '../../shared/spotlight.directive';

@Component({
    selector: 'app-experience',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [Reveal, Spotlight],
    templateUrl: './experience.html',
    styleUrl: './experience.scss'
})
export class Experience {
    protected readonly jobs = jobs;
}
