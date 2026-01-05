import React from 'react';
import Button, { ButtonProps } from './Button';

export type ButtonDangerProps = Omit<ButtonProps, 'variant'> & {
  variant?: 'Primary' | 'Subtle';
};

export default function ButtonDanger({
  variant = 'Primary',
  ...props
}: ButtonDangerProps) {
  // Danger 버튼은 Primary 또는 Subtle variant를 사용하되, 색상을 위험 색상으로 변경
  const dangerStyles: React.CSSProperties = {
    ...(variant === 'Primary'
      ? {
          backgroundColor: 'var(--sds-color-bg-danger, #d32f2f)',
          color: 'var(--sds-color-text-danger-on-danger, #ffffff)',
        }
      : {
          backgroundColor: 'transparent',
          color: 'var(--sds-color-text-danger, #d32f2f)',
        }),
  };

  return (
    <Button
      {...props}
      variant={variant === 'Primary' ? 'Primary' : 'Subtle'}
      className={`button-danger ${props.className || ''}`}
      data-node-id="185:865"
    />
  );
}

