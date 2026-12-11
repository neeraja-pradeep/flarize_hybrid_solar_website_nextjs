import type { ComponentProps } from 'react';
import { buttonClassName, type ButtonStyleOptions } from './button-styles';

type ButtonProps = ComponentProps<'button'> & Omit<ButtonStyleOptions, 'className'>;

export function Button({ variant, size, isFullWidth, isBusy, className, type = 'button', ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClassName({ variant, size, isFullWidth, isBusy, className })}
      {...rest}
    />
  );
}
