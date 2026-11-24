import { defineConfig } from 'vite';
import { reactRouter } from '@react-router/dev/vite';
import { oxygen } from '@shopify/mini-oxygen/vite';

/** MiniOxygen emulates a Web-standard Workers runtime locally. Application
 * code never imports Oxygen APIs, so Cloudflare/Oxygen deployment stays a
 * deployment-boundary concern. */
export default defineConfig({
  plugins: [...oxygen(), reactRouter()],
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
  ssr: {
    optimizeDeps: {
      include: [
        'react',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
        'react-dom',
        'react-dom/server',
        'react-router',
      ],
    },
  },
});
