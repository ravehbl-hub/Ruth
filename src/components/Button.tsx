import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'default' | 'sm';

const baseClasses =
  'inline-flex items-center justify-center gap-2 font-sans font-semibold rounded-pill transition-all duration-200 ease-out disabled:cursor-not-allowed';

const sizeClasses: Record<Size, string> = {
  default: 'text-base px-6 py-3.5',
  sm: 'text-sm px-5 py-3',
};

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-gold-400 text-ink hover:bg-gold-500 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:bg-gold-600 disabled:bg-gold-200 disabled:text-muted disabled:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2',
  secondary:
    'bg-teal-700 text-white hover:bg-teal-800 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 disabled:bg-teal-200 disabled:text-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2',
  ghost:
    'bg-transparent text-teal-700 border border-teal-700/30 hover:border-teal-700 hover:bg-teal-50 active:bg-teal-100 disabled:text-muted disabled:border-line focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2',
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { as?: 'button' };
type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { as: 'a' };
// `as="link"` routes client-side; use it for in-app destinations, `as="a"` for external URLs.
type ButtonAsRouterLink = CommonProps & Omit<LinkProps, 'className'> & { as: 'link' };

export function Button(props: ButtonAsButton | ButtonAsLink | ButtonAsRouterLink) {
  const { variant = 'primary', size = 'default', className = '', children } = props;
  const classes = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

  if (props.as === 'link') {
    const { variant: _v, size: _s, className: _c, children: _ch, as: _a, ...rest } = props;
    void _v;
    void _s;
    void _c;
    void _ch;
    void _a;
    return (
      <Link className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if (props.as === 'a') {
    const { variant: _v, size: _s, className: _c, children: _ch, as: _a, ...rest } =
      props;
    void _v;
    void _s;
    void _c;
    void _ch;
    void _a;
    return (
      <a className={classes} {...rest}>
        {children}
      </a>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, as: _a, ...rest } =
    props as ButtonAsButton;
  void _v;
  void _s;
  void _c;
  void _ch;
  void _a;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
