import { Job } from './types';

/**
 * Work history. Order doesn't matter – jobs and roles are sorted by date automatically.
 *
 * To add a new job:
 *   1. Drop the company logo into `public/logos/` (square, ~200px, webp or png).
 *   2. Add an entry below with a role that has a `start` but no `end`.
 *   3. Give your previous role an `end` month.
 * The hero, the About section and the "years of experience" stat update by themselves.
 */
export const experience: Job[] = [
    {
        company: 'Capgemini',
        logo: 'logos/capgemini.png',
        location: 'Wrocław',
        roles: [{ title: 'Senior Software Engineer', start: '2026-12' }],
        stack: ['.NET', 'Angular', 'Azure Cloud', 'Kubernetes', 'C#', 'Azure DevOps', 'PostgreSQL', 'Entity Framework']
    },
    {
        company: 'Canon Ophthalmic Technologies',
        logo: 'logos/canon.webp',
        location: 'Wrocław',
        roles: [
            { title: 'Senior Software Engineer', start: '2023-11', end: '2026-12' },
            { title: 'Fullstack Developer & Team Lead', start: '2023-04', end: '2023-10' },
            { title: 'Fullstack Developer', start: '2022-10', end: '2023-03' }
        ],
        stack: ['Angular', '.NET', 'C#', 'Docker', 'Azure DevOps', 'nginx', 'PostgreSQL', 'Prisma']
    },
    {
        company: 'Netcompany',
        logo: 'logos/netcompany.webp',
        location: 'Warsaw',
        roles: [{ title: 'Consultant & Software Engineer', start: '2022-04', end: '2022-09' }],
        stack: ['C#', 'ASP.NET', '.NET', 'Azure DevOps', 'SQL Server', 'Azure VMs', 'Kubernetes']
    },
    {
        company: 'Unit4',
        logo: 'logos/unit4.webp',
        location: 'Wrocław',
        roles: [{ title: 'Software Engineer Intern', start: '2021-06', end: '2021-12' }],
        stack: ['C#', '.NET', 'SQL Server', 'Azure DevOps']
    }
];
