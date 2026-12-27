/**
 * Content types for the page. Everything you normally edit lives next to this file:
 *   profile.ts    – name, bio, contact details, socials, traits
 *   experience.ts – jobs and roles (the current job is detected automatically)
 *   projects.ts   – project cards
 *   skills.ts     – toolbox groups
 *   interests.ts  – "Beyond the code" items
 */

/** A month in `YYYY-MM` format, e.g. `'2024-03'`. */
export type YearMonth = `${number}-${number}`;

export type SocialIcon = 'linkedin' | 'github' | 'mail';

export interface Social {
    label: string;
    url: string;
    icon: SocialIcon;
}

export interface Profile {
    name: string;
    location: string;
    email: string;
    /** Short line shown under your name in the hero. */
    tagline: string;
    /** Paragraphs in the About section. A sentence about your current job is added automatically. */
    bio: string[];
    education: string;
    /** What you're studying right now; shown in the About facts. Optional. */
    studying?: string;
    /** Languages you speak, e.g. 'Fluent in English'; shown in the About facts. Optional. */
    languages?: string;
    socials: Social[];
    traits: string[];
}

export interface Role {
    title: string;
    /** First month in the role. */
    start: YearMonth;
    /** Last month in the role (inclusive). Leave out while you still hold the role. */
    end?: YearMonth;
}

export interface Job {
    company: string;
    /** Path inside `public/`, e.g. `'logos/canon.webp'`. */
    logo: string;
    location: string;
    /** Company website, optional. */
    url?: string;
    /** Roles at this company, in any order – they are sorted newest first. */
    roles: Role[];
    stack: string[];
    /** Optional bullet points about what you achieved there. */
    highlights?: string[];
}

export interface Project {
    name: string;
    description: string;
    /** Path inside `public/`, e.g. `'projects/twinklecards.png'`. */
    image: string;
    link: string;
    tags: string[];
    /** Featured projects get a wider card. Two fit side by side, so feature an even number. */
    featured?: boolean;
    /** Spans the full width with the image beside the text. Meant for one project at the top. */
    wide?: boolean;
}

export interface SkillGroup {
    title: string;
    skills: string[];
    /** Shown as a full-width, accented card with an optional note, for what you're focused on right now. */
    focus?: boolean;
    note?: string;
}

export interface Interest {
    emoji: string;
    label: string;
}
