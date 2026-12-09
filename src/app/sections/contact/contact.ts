import { ChangeDetectionStrategy, Component, VERSION, signal } from '@angular/core';
import { profile } from '../../../content/profile';
import { Icon } from '../../shared/icon';
import { Reveal } from '../../shared/reveal.directive';

@Component({
    selector: 'app-contact',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [Icon, Reveal],
    templateUrl: './contact.html',
    styleUrl: './contact.scss'
})
export class Contact {
    protected readonly profile = profile;
    protected readonly year = new Date().getFullYear();
    protected readonly angularVersion = VERSION.major;
    protected readonly copied = signal(false);
    private resetTimer?: ReturnType<typeof setTimeout>;

    protected async copyEmail(): Promise<void> {
        try {
            await navigator.clipboard.writeText(profile.email);
            this.copied.set(true);
            clearTimeout(this.resetTimer);
            this.resetTimer = setTimeout(() => this.copied.set(false), 2000);
        } catch {
            window.location.href = `mailto:${profile.email}`;
        }
    }
}
