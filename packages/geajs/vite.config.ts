import { defineConfig } from 'vite'
import { geaPlugin } from '@geajs/vite-plugin';
import { resolve } from 'node:path'
import dts from 'vite-plugin-dts'

export default defineConfig({
  plugins: [
    geaPlugin(),
    dts({
      entryRoot: './src',
      outDirs: ['./dist'],
      insertTypesEntry: true,
      tsconfigPath: resolve(import.meta.dirname, 'tsconfig.json'),
    }),
  ],
  build: {
    lib: {
      entry: resolve(import.meta.dirname, 'src/index.ts'),
      formats: ['es'],
      fileName: 'index',
    },
    rolldownOptions: {
      external: [
        '@geajs/core',
        /^@todoroki-ui\//,
        'clsx',
      ],
    },
  },
})