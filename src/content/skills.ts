import { SkillGroup } from './types';

export const skillGroups: SkillGroup[] = [
    {
        title: 'AI & Agents',
        focus: true,
        note: 'Current focus: building the harness around AI coding agents, including tools, context, guardrails and evals.',
        skills: ['Harness engineering', 'AI coding agents', 'Context engineering', 'Agent tooling', 'Evals', 'Guardrails']
    },
    { title: 'Frontend', skills: ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS / SCSS'] },
    {
        title: 'Backend & Data',
        skills: ['C#', '.NET', 'REST APIs', 'Microservices', 'RabbitMQ', 'SQL Server', 'PostgreSQL', 'Entity Framework']
    },
    {
        title: 'Cloud & DevOps',
        skills: ['Docker', 'Kubernetes', 'Azure Cloud', 'Azure DevOps', 'CI/CD', 'nginx', 'Git']
    },
    { title: 'Also worked with', skills: ['Node.js', 'React', 'Next.js', 'Svelte', 'Python', 'Firebase', 'Tailwind CSS'] }
];
