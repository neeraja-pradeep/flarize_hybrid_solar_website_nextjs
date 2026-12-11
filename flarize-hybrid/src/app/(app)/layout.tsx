import type { Metadata } from 'next';
import { Providers } from './providers';

// Authenticated app surface: never indexed (handbook §2.8).
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <Providers>{children}</Providers>;
}
