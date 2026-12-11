import { cacheLife } from 'next/cache';

async function getCurrentYear(): Promise<number> {
  'use cache';
  cacheLife('max');
  return new Date().getFullYear();
}

export async function CopyrightYear() {
  return <>{await getCurrentYear()}</>;
}
