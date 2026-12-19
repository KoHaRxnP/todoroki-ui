import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite'
import { resolve } from 'node:path'
import dts from 'vite-plugin-dts'

export default defineConfig({
  plugins: [
    vue(),
    dts({
      tsconfigPath: './tsconfig.json',
      entryRoot: './src',
      outDirs: ['./dist'],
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
        'react',
        'react-native',
        '@todoroki-ui/core',
      ],
    },
  },
})