const base =
  'group inline-flex items-center justify-center gap-2 rounded-control font-sans font-medium tracking-[0.01em] ' +
  'transition-colors duration-200 ease-haveli select-none disabled:pointer-events-none disabled:opacity-45';

const sizes = {
  md: 'h-11 px-5 text-sm',
  lg: 'h-[3.25rem] px-6 text-[0.95rem]',
};

const fills = {
  primary: 'bg-chilli text-cream hover:bg-chilli-deep',
  secondary: 'bg-cream text-walnut hover:bg-cream-deep',
  outline: {
    light: 'border border-cream/45 text-cream hover:bg-cream/12',
    dark: 'border border-walnut/35 text-walnut hover:bg-walnut/8',
  },
  ghost: {
    light: 'text-cream/85 hover:text-cream',
    dark: 'text-walnut/70 hover:text-walnut',
  },
};

const pick = (variant, tone) => {
  const value = fills[variant] ?? fills.primary;
  return typeof value === 'string' ? value : value[tone] ?? value.light;
};

export default function Button({
  variant = 'primary',
  tone = 'light',
  size = 'md',
  href,
  icon: Icon,
  iconPosition = 'right',
  className = '',
  children,
  ...rest
}) {
  const classes = [base, sizes[size] ?? sizes.md, pick(variant, tone), className].join(' ');

  const content = (
    <>
      {Icon && iconPosition === 'left' ? (
        <Icon aria-hidden="true" className="size-[1.05em] shrink-0" strokeWidth={1.75} />
      ) : null}
      <span>{children}</span>
      {Icon && iconPosition === 'right' ? (
        <Icon aria-hidden="true" className="size-[1.05em] shrink-0" strokeWidth={1.75} />
      ) : null}
    </>
  );

  if (href) {
    const isExternal = /^https?:/i.test(href);
    return (
      <a
        href={href}
        className={classes}
        {...(isExternal ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}
