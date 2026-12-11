'use client';

import { whatsappUrl } from '@/shared/lib/whatsapp';
import { Button } from '@/ui/button';
import { Container } from '@/ui/container';
import { TYPE } from '@/ui/typography';

export default function MarketingError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Container className="flex flex-col items-center gap-4 py-section text-center">
      <h1 className={TYPE.h2}>Something went wrong.</h1>
      <p className={TYPE.intro}>
        Please try again. If it keeps happening,{' '}
        <a href={whatsappUrl()} target="_blank" rel="noopener" className="underline">
          WhatsApp us
        </a>
        .
      </p>
      <Button onClick={reset}>Try again</Button>
    </Container>
  );
}
