import { Project } from './types';

/** Public projects, shown in the order listed. Put the image in `public/projects/`. */
export const projects: Project[] = [
    {
        name: 'Encore',
        description:
            'Concert alerts for the artists you follow. Encore checks Ticketmaster daily and tells you about shows in the area you choose, and when their tickets go on sale.',
        image: 'projects/encore.png',
        link: 'https://encore.kwapien.dev',
        tags: ['Angular', 'SignalR', 'Redis', 'RabbitMQ', 'Microservices'],
        wide: true
    },
    {
        name: 'TwinkleCards ✨',
        description: 'The best place to create, organize and study from your own collections of flashcards.',
        image: 'projects/twinklecards.png',
        link: 'https://twinklecards.kwapien.dev',
        tags: ['Angular', 'Firebase', 'Serverless', 'Realtime', 'Animations'],
        featured: true
    },
    {
        name: 'Collapp',
        description:
            'A platform for collaborative workspaces where people can even write their own plugins. My CS bachelor project, co-created with friends.',
        image: 'projects/collapp.png',
        link: 'https://collapp-zpi.github.io/#/',
        tags: ['React', 'Next.js', 'Micro-frontends', 'Prisma', 'Postgres', 'Tailwind'],
        featured: true
    },
    {
        name: 'OS State',
        description: 'A dashboard showing the state of a machine. I use it to monitor my Raspberry Pi.',
        image: 'projects/osstate.png',
        link: 'https://github.com/PepeKwapien/os-state',
        tags: ['Svelte', 'SvelteKit', 'Cloudflare', 'Raspberry Pi']
    },
    {
        name: 'PokeWeakness',
        description: 'For those who want to be the very best and learn how to beat… ekhem, catch them all.',
        image: 'projects/pokeweakness.png',
        link: 'https://github.com/PepeKwapien/PokeWeakness',
        tags: ['Angular', 'Angular Material', 'TypeScript']
    },
    {
        name: 'Pokemon Basics',
        description: 'The foundation for my Pokémon projects: an API crawler, a logger and a REST API.',
        image: 'projects/pokemonbasics.png',
        link: 'https://github.com/PepeKwapien/PokemonBasics',
        tags: ['.NET Core', 'EF Core', 'API', 'Tests']
    },
    {
        name: 'Learn Japanese',
        description: 'An app that helps you learn and remember Hiragana and Katakana characters.',
        image: 'projects/learnjapanese.png',
        link: 'https://pepekwapien.github.io/LearnJapanese/',
        tags: ['Angular', 'TypeScript']
    },
    {
        name: 'PepeDex',
        description: 'A desktop encyclopedia for Pokémon.',
        image: 'projects/pepedex.png',
        link: 'https://github.com/PepeKwapien/pepe-dex',
        tags: ['Python', 'Tkinter', 'REST']
    }
];
