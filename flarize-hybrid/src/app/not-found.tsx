import { ButtonLink } from '@/ui/button-link';
import { Container } from '@/ui/container';
import { TYPE } from '@/ui/typography';

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <h1 className={TYPE.h2}>Page not found</h1>
      <p className={TYPE.intro}>The page you were looking for doesn’t exist or has moved.</p>
      <ButtonLink href="/">Go to hybrid solar</ButtonLink>
    </Container>
  );
}
