import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

export default defineConfig({
  root: 'src',
  publicDir: '../public',
  base: '/GOLD-HIGH-OIL/',
  plugins: [react()],
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        home: resolve('src/index.html'),
        business: resolve('src/business.html'),
        vision: resolve('src/vision.html'),
        mission: resolve('src/mission.html'),
        problem: resolve('src/problem.html'),
        solution: resolve('src/solution.html'),
        objectives: resolve('src/objectives.html'),
        'project-description': resolve('src/project-description.html'),
        'our-oil': resolve('src/our-oil.html'),
        activities: resolve('src/activities.html'),
      },
    },
  },
})
