import { TYPE } from './typography';

interface AccentedTextProps {
  lead?: string;
  accent: string;
  trail?: string;
}

/** Copy with one phrase highlighted in brand orange. */
export function AccentedText({ lead, accent, trail }: AccentedTextProps) {
  return (
    <>
      {lead}
      <span className={TYPE.accent}>{accent}</span>
      {trail}
    </>
  );
}
