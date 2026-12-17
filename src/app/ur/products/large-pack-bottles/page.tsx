import { pageMeta, renderPage } from '@/views/registry';

export const metadata = pageMeta('largePack', 'ur');

export default function Page() {
  return renderPage('largePack', 'ur');
}
