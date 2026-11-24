import type { Config } from '@react-router/dev/config';

/** VÉLTR uses the conventional Hydrogen `app/` directory. The whole source
 * tree moved there unchanged, so component imports were not rewritten. */
export default {
  ssr: true,
  buildDirectory: 'dist',
} satisfies Config;
