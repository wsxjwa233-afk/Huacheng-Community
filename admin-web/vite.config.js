import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  // Build output is served as a static bundle by the API container. Relative
  // asset URLs keep the bundle usable when mounted below a non-root path.
  base: './',
  build: {
    // Keep the large UI/chart dependencies in predictable cacheable chunks
    // instead of emitting one multi-megabyte application script.
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['vue', 'vue-router', 'pinia'],
          element: ['element-plus', '@element-plus/icons-vue'],
          charts: ['echarts']
        }
      }
    }
  },
  server: {
    port: 5188
  }
})
