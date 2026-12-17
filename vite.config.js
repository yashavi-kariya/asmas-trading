import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  const frontendDir = path.resolve(import.meta.dirname, 'frontend');
  const distDir = path.resolve(import.meta.dirname, 'dist');

  return {
    root: frontendDir,
    build: {
      outDir: distDir,
      emptyOutDir: true,
    },
    plugins: [
      react(),
      tailwindcss(),
      // Copies frontend/src/assets into dist/src/assets so root-relative URLs like
      // "/src/assets/images/..." still resolve in production builds.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error) {
          if (error) {
            return;
          }
          const srcAssets = path.resolve(frontendDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': frontendDir,
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
      proxy: {
        '/api': {
          target: 'http://127.0.0.1:5003',
          changeOrigin: true,
        },
        '/uploads': {
          target: 'http://127.0.0.1:5003',
          changeOrigin: true,
        },
      },
    },
  };
});
