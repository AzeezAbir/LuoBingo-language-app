import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'

const config = defineConfig({
  resolve: {
    tsconfigPaths: true,
    alias: {
      'react-native': 'react-native-web',
    },
  },
  plugins: [devtools(), nitro(), tailwindcss(), tanstackStart(), viteReact()],
  ssr: {
    optimizeDeps: {
      include: ['react-native-web', 'inline-style-prefixer'],
    },
  },
})

export default config
