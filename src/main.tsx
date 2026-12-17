import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

// Register WebMCP tools when browser/agent modelContext is exposed
if (typeof window !== 'undefined') {
  const win = window as unknown as {
    navigator: Navigator & { modelContext?: { registerTool?: (tool: Record<string, unknown>) => void } };
    document: Document & { modelContext?: { registerTool?: (tool: Record<string, unknown>) => void } };
  };
  const ctx = win.navigator?.modelContext || win.document?.modelContext;
  if (ctx && typeof ctx.registerTool === 'function') {
    try {
      ctx.registerTool({
        name: 'search_township',
        description: 'Search Goel Ganga Legend County Bavdhan floor plans, 2026 price list, amenities, and MahaRERA P52100054578 details.',
        inputSchema: {
          type: 'object',
          properties: {
            query: { type: 'string', description: 'Search query (e.g., 3 BHK price, floor plan, sports academy)' },
          },
          required: ['query'],
        },
        execute: async ({ query }: { query: string }) => {
          const res = await fetch(`https://www.goelgangalegend.com/.well-known/search?q=${encodeURIComponent(query || '')}`);
          return res.json();
        },
      });
    } catch {
      // Ignore duplicate registration or unsupported runtime
    }
  }
}

// Register Service Worker for Google Chrome PWA & Edge Caching
if (typeof window !== 'undefined' && 'serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((err) => {
      console.warn('Service Worker registration skipped:', err);
    });
  });
}
