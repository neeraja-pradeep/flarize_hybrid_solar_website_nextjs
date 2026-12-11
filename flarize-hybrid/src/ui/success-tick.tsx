import { Icon } from './icon';

/** Green round tick shown on successful submission. */
export function SuccessTick() {
  return (
    <span className="flex size-14 items-center justify-center rounded-full bg-leaf text-green">
      <Icon name="tick" size={24} />
    </span>
  );
}
