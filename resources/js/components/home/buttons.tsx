import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { PresentationLink } from '@/components/presentation-link';
import { Glyph } from './glyph';

type LinkProps = {
    href: string | { url: string };
    children: ReactNode;
    className?: string;
    restricted?: boolean;
    presentationHref?: string;
    presentationLabel?: ReactNode;
};

export const actionButtonClass =
    'rounded-[8px] font-heading font-bold transition-[background-color,border-color,color,box-shadow] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-3 motion-reduce:transition-none';

function Anchor({
    href,
    children,
    className,
    restricted,
    presentationHref,
    presentationLabel,
}: LinkProps) {
    const to = typeof href === 'string' ? href : href.url;

    if (restricted) {
        return (
            <PresentationLink
                href={href}
                className={className}
                presentationHref={presentationHref}
                presentationLabel={presentationLabel}
            >
                {children}
            </PresentationLink>
        );
    }

    return to.startsWith('#') ? (
        <a href={to} className={className}>
            {children}
        </a>
    ) : (
        <Link href={to} className={className}>
            {children}
        </Link>
    );
}

/** Botón principal: azul con flecha. */
export function PrimaryButton({
    href,
    children,
    className = 'px-[24px] py-[18.5px]',
}: LinkProps) {
    return (
        <Anchor
            href={href}
            className={`group flex shrink-0 items-center justify-center gap-[10px] border border-[#133260] bg-[#133260] text-white hover:border-[#142743] hover:bg-[#142743] hover:shadow-[0_6px_14px_rgba(19,50,96,0.14)] focus-visible:outline-[#133260] ${actionButtonClass} ${className}`}
        >
            <span className="text-trim text-[16px] leading-[24px] whitespace-nowrap">
                {children}
            </span>
            <Glyph
                src="arrow-hero.svg"
                className="size-[11px] transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
        </Anchor>
    );
}

/** Botón secundario con borde. */
export function OutlineButton({
    href,
    children,
    className = 'px-[24px] py-[18.5px] text-[16px]',
    restricted,
    presentationHref,
    presentationLabel,
}: LinkProps) {
    return (
        <Anchor
            href={href}
            restricted={restricted}
            presentationHref={presentationHref}
            presentationLabel={presentationLabel}
            className={`flex shrink-0 items-center justify-center border border-[#cad5e2] bg-white text-[#133260] hover:border-[#133260] hover:bg-[#f3f7fb] hover:shadow-[0_5px_12px_rgba(19,50,96,0.08)] focus-visible:outline-[#133260] ${actionButtonClass} ${className}`}
        >
            <span className="text-trim leading-[24px] whitespace-nowrap">
                {children}
            </span>
        </Anchor>
    );
}

/** Enlace de texto azul con flecha ("Ver directorio completo", etc.). */
export function TextLink({
    href,
    children,
    arrow,
    arrowClassName = 'size-[9px]',
    arrowInset,
    className = 'gap-[9px]',
    textClassName = 'text-[14px]',
}: {
    href: string;
    children: ReactNode;
    arrow: string;
    arrowClassName?: string;
    arrowInset?: string;
    className?: string;
    textClassName?: string;
}) {
    return (
        <a
            href={href}
            className={`group flex shrink-0 items-center rounded-[8px] font-heading transition-colors duration-200 hover:text-[#142743] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#133260] motion-reduce:transition-none ${className}`}
        >
            <span
                className={`text-trim leading-[22px] font-bold whitespace-nowrap text-[#133260] group-hover:underline ${textClassName}`}
            >
                {children}
            </span>
            <Glyph
                src={arrow}
                className={`${arrowClassName} transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-reduce:transition-none`}
                inset={arrowInset}
            />
        </a>
    );
}
