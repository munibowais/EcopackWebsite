import { pageMeta, renderPage } from '@/views/registry';

export const metadata = pageMeta('largePack', 'en');

export default function Page() {
  return renderPage('largePack', 'en');
}
