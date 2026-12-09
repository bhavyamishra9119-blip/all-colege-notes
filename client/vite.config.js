import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
    proxy: {
      '/api': {
        target: 'http://localhost:5001',
        changeOrigin: true
      }
    }
  },
  build: {
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('lucide-react')) {
              return 'vendor-icons';
            }
            if (id.includes('katex')) {
              return 'vendor-katex';
            }
            if (/[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) {
              return 'vendor-react';
            }
            // Let dynamic imports (like mermaid and its graph engines) split into async chunks automatically
            return undefined;
          }
          if (id.includes('src/data/questionPapersData')) {
            return 'data-question-papers';
          }
          if (id.includes('src/data/labManualsData')) {
            return 'data-lab-manuals';
          }
          if (id.includes('src/data/examRevisionNotesData')) {
            return 'data-exam-revision';
          }
          if (id.includes('src/data/')) {
            return 'curriculum-notes-data';
          }
        }
      }
    }
  }
});
