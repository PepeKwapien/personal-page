import { ChangeDetectionStrategy, Component } from '@angular/core';
import { projects } from '../../../content/projects';
import { Icon } from '../../shared/icon';
import { Reveal } from '../../shared/reveal.directive';
import { Spotlight } from '../../shared/spotlight.directive';

@Component({
    selector: 'app-projects',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [Icon, Reveal, Spotlight],
    templateUrl: './projects.html',
    styleUrl: './projects.scss'
})
export class Projects {
    protected readonly projects = projects.map((project) => {
        const url = new URL(project.link);
        const isRepo = url.hostname === 'github.com';
        return {
            ...project,
            linkLabel: isRepo ? 'Source code' : 'Live site',
            host: isRepo ? 'GitHub' : url.hostname.replace(/^www\./, '')
        };
    });
}
