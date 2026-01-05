import React from 'react';
import './Button.css';

export type ButtonVariant = 'Primary' | 'Neutral' | 'Subtle';
export type ButtonState = 'Default' | 'Hover' | 'Disabled';
export type ButtonSize = 'Medium' | 'Small';

export type ButtonProps = {
  label?: string;
  variant?: ButtonVariant;
  state?: ButtonState;
  size?: ButtonSize;
  iconStart?: React.ReactNode;
  iconEnd?: React.ReactNode;
  hasIconStart?: boolean;
  hasIconEnd?: boolean;
  onClick?: () => void;
  className?: string;
};

export default function Button({
  label = 'Button',
  variant = 'Primary',
  state = 'Default',
  size = 'Medium',
  iconStart,
  iconEnd,
  hasIconStart = false,
  hasIconEnd = false,
  onClick,
  className = '',
}: ButtonProps) {
  const isDisabled = state === 'Disabled';
  const handleClick = isDisabled ? undefined : onClick;

  const baseStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    fontFamily: "var(--sds-typography-body-font-family, 'Inter', sans-serif)",
    fontWeight: 'var(--sds-typography-body-font-weight-regular, 400)',
    fontSize: 'var(--sds-typography-body-size-medium, 16px)',
    lineHeight: 1,
    border: 'none',
    borderRadius: 'var(--sds-radius-4, 4px)',
    cursor: isDisabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.2s ease',
    whiteSpace: 'nowrap',
  };

  // Size styles
  const sizeStyles: React.CSSProperties =
    size === 'Small'
      ? {
          height: '32px',
          padding: 'var(--sds-spacing-8, 8px) var(--sds-spacing-12, 12px)',
          fontSize: 'var(--sds-typography-body-size-small, 14px)',
        }
      : {
          height: '40px',
          padding: 'var(--sds-spacing-12, 12px) var(--sds-spacing-16, 16px)',
        };

  // Variant styles
  const variantStyles: Record<ButtonVariant, Record<ButtonState, React.CSSProperties>> = {
    Primary: {
      Default: {
        backgroundColor: 'var(--sds-color-bg-brand, #1a73e8)',
        color: 'var(--sds-color-text-brand-on-brand, #f5f5f5)',
      },
      Hover: {
        backgroundColor: 'var(--sds-color-bg-brand-hover, #1557b0)',
        color: 'var(--sds-color-text-brand-on-brand, #f5f5f5)',
      },
      Disabled: {
        backgroundColor: 'var(--sds-color-bg-disabled, #e0e0e0)',
        color: 'var(--sds-color-text-disabled, #9e9e9e)',
        opacity: 0.6,
      },
    },
    Neutral: {
      Default: {
        backgroundColor: 'var(--sds-color-bg-neutral, #ffffff)',
        color: 'var(--sds-color-text-neutral, #1e1e1e)',
        border: '1px solid var(--sds-color-border-neutral, #d0d0d0)',
      },
      Hover: {
        backgroundColor: 'var(--sds-color-bg-neutral-hover, #f5f5f5)',
        color: 'var(--sds-color-text-neutral, #1e1e1e)',
        border: '1px solid var(--sds-color-border-neutral-hover, #b0b0b0)',
      },
      Disabled: {
        backgroundColor: 'var(--sds-color-bg-disabled, #f5f5f5)',
        color: 'var(--sds-color-text-disabled, #9e9e9e)',
        border: '1px solid var(--sds-color-border-disabled, #e0e0e0)',
        opacity: 0.6,
      },
    },
    Subtle: {
      Default: {
        backgroundColor: 'transparent',
        color: 'var(--sds-color-text-subtle, #1e1e1e)',
      },
      Hover: {
        backgroundColor: 'var(--sds-color-bg-subtle-hover, #f5f5f5)',
        color: 'var(--sds-color-text-subtle, #1e1e1e)',
      },
      Disabled: {
        backgroundColor: 'transparent',
        color: 'var(--sds-color-text-disabled, #9e9e9e)',
        opacity: 0.6,
      },
    },
  };

  const currentStyles = {
    ...baseStyles,
    ...sizeStyles,
    ...variantStyles[variant][state],
  };

  return (
    <button
      style={currentStyles}
      onClick={handleClick}
      disabled={isDisabled}
      className={`button button--${variant.toLowerCase()} button--${state.toLowerCase()} button--${size.toLowerCase()} ${className}`}
      data-name={`Variant=${variant}, State=${state}, Size=${size}`}
      data-node-id="4185:3779"
    >
      {hasIconStart && iconStart && (
        <span className="button__icon button__icon--start" style={{ width: '16px', height: '16px' }}>
          {iconStart}
        </span>
      )}
      <span className="button__label">{label}</span>
      {hasIconEnd && iconEnd && (
        <span className="button__icon button__icon--end" style={{ width: '16px', height: '16px' }}>
          {iconEnd}
        </span>
      )}
    </button>
  );
}

