import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

function inlineMainCss(): Plugin {
  return {
    name: 'inline-main-css',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const htmlAsset = bundle['index.html'];
      if (!htmlAsset || htmlAsset.type !== 'asset' || typeof htmlAsset.source !== 'string') return;

      let html = htmlAsset.source;
      for (const [fileName, asset] of Object.entries(bundle)) {
        if (fileName.endsWith('.css') && asset.type === 'asset' && typeof asset.source === 'string') {
          const escaped = fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const linkRegex = new RegExp(`<link[^>]*rel="stylesheet"[^>]*href="/${escaped}"[^>]*>`, 'i');
          if (linkRegex.test(html)) {
            html = html.replace(linkRegex, `<style>${asset.source}</style>`);
            delete bundle[fileName];
          }
        }
      }
      htmlAsset.source = html;
    },
  };
}

export default defineConfig({
  plugins: [react(), inlineMainCss()],
  build: {
    target: 'es2022',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom')) return 'vendor-react';
            if (id.includes('framer-motion')) return 'vendor-motion';
            if (id.includes('lucide-react')) return 'vendor-icons';
          }
        }
      }
    },
    chunkSizeWarningLimit: 1000,
    cssCodeSplit: true,
    minify: 'terser',
    terserOptions: {
      compress: { drop_console: true, drop_debugger: true }
    }
  }
})
