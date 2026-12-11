import 'server-only';
import type { z } from 'zod';
import { env } from '@/shared/config/env';
import { ApiError } from './errors';

type ApiFetchInit<T> = Omit<RequestInit, 'body'> & {
  schema: z.ZodType<T>;
  body?: unknown;
  next?: NextFetchRequestConfig;
};

/** True once API_BASE_URL is configured; until then features serve static content. */
export const isApiConfigured = (): boolean => Boolean(env.API_BASE_URL);

/** Typed, server-only fetch against the Flarize backend. Every response is Zod-parsed. */
export async function apiFetch<T>(path: string, init: ApiFetchInit<T>): Promise<T> {
  if (!env.API_BASE_URL) {
    throw new ApiError('network', 'API_BASE_URL is not configured');
  }
  const { schema, body, headers, ...rest } = init;
  let res: Response;
  try {
    res = await fetch(`${env.API_BASE_URL}${path}`, {
      ...rest,
      headers: { 'content-type': 'application/json', ...headers },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch (cause) {
    throw new ApiError('network', cause instanceof Error ? cause.message : 'Network request failed');
  }
  if (!res.ok) throw ApiError.fromResponse(res);
  return schema.parse(await res.json());
}
