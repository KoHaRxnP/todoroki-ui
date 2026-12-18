import { defineConfig } from "astro/config";
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    integrations: [
        react({
            include: ['**/@todoroki-ui/react/**'],
        }),
    ],
    vite: {
        plugins: [tailwindcss()],
    },
    site: 'https://koharxnp.github.io',
    base: '/todoroki-ui',
});
