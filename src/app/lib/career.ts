import { experience } from '../../content/experience';
import { Job, Role, YearMonth } from '../../content/types';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Months since year 0, so two months can be compared and subtracted. */
function toIndex(value: YearMonth): number {
    const [year, month] = value.split('-').map(Number);
    return year * 12 + (month - 1);
}

function nowIndex(): number {
    const now = new Date();
    return now.getFullYear() * 12 + now.getMonth();
}

function roleEnd(role: Role): number {
    return role.end ? toIndex(role.end) : nowIndex();
}

export function formatMonth(value: YearMonth): string {
    const index = toIndex(value);
    return `${MONTHS[index % 12]} ${Math.floor(index / 12)}`;
}

/** Inclusive length of a span of months, e.g. `1 yr 3 mos`. */
export function formatDuration(totalMonths: number): string {
    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;
    const parts: string[] = [];
    if (years) parts.push(`${years} ${years === 1 ? 'yr' : 'yrs'}`);
    if (months || !years) parts.push(`${months} ${months === 1 ? 'mo' : 'mos'}`);
    return parts.join(' ');
}

export interface RoleView extends Role {
    current: boolean;
    period: string;
    duration: string;
}

export interface JobView extends Omit<Job, 'roles'> {
    roles: RoleView[];
    current: boolean;
    duration: string;
}

function toRoleView(role: Role): RoleView {
    const months = roleEnd(role) - toIndex(role.start) + 1;
    return {
        ...role,
        current: !role.end,
        period: `${formatMonth(role.start)} — ${role.end ? formatMonth(role.end) : 'Present'}`,
        duration: formatDuration(months)
    };
}

function toJobView(job: Job): JobView {
    const roles = [...job.roles].sort((a, b) => roleEnd(b) - roleEnd(a) || toIndex(b.start) - toIndex(a.start));
    const first = Math.min(...roles.map((r) => toIndex(r.start)));
    const last = Math.max(...roles.map(roleEnd));
    return {
        ...job,
        roles: roles.map(toRoleView),
        current: roles.some((r) => !r.end),
        duration: formatDuration(last - first + 1)
    };
}

/** Jobs newest first, with formatted periods and durations. */
export const jobs: JobView[] = experience
    .map(toJobView)
    .sort((a, b) => Number(b.current) - Number(a.current) || toIndex(b.roles[0].start) - toIndex(a.roles[0].start));

/** The job you hold right now (a role without `end`), or the most recent one. */
export const currentJob: JobView | undefined = jobs[0];
export const currentRole: RoleView | undefined = currentJob?.roles[0];

/** Whole years since the first role started. */
export function yearsOfExperience(): number {
    const starts = experience.flatMap((job) => job.roles.map((r) => toIndex(r.start)));
    if (!starts.length) return 0;
    return Math.floor((nowIndex() - Math.min(...starts)) / 12);
}

/** Joins a list as natural language: `a, b and c`. */
export function humanList(items: string[]): string {
    if (items.length <= 1) return items.join('');
    return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}
