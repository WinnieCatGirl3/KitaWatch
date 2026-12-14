import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  // Tauri dev expects a fixed port
  server: {
    host: true,
    allowedHosts: ['kitawatch.free.nf'],
    port: 1420,
    strictPort: true,
    // src-tauri/target holds multi-GB of cargo/gradle output (the Android
    // cross-build alone is ~8 GB). Watching it stalls Vite's event loop for
    // minutes on Windows and trips EBUSY locks on the .so files — dev assets
    // live in src/ and index.html only.
    watch: {
      ignored: ['**/src-tauri/target/**', '**/src-tauri/gen/**'],
    },
  },
  build: {
    target: 'es2021',
    rollupOptions: {
      output: {
        manualChunks: (id: string) => {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom') || id.includes('node_modules/react-router-dom')) return 'react-vendor';
          if (id.includes('node_modules/@supabase/supabase-js')) return 'supabase';
        },
      },
    },
  },
});
