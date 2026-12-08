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
            className={`flex shrink-0 items-center justify-center gap-[10px] rounded-[8px] border border-solid border-[#133260] bg-[#133260] ${className}`}
        >
            <span className="font-arial text-trim text-[14px] leading-[20px] font-bold whitespace-nowrap text-white">
                {children}
            </span>
            <Glyph src="arrow-hero.svg" className="size-[9.333px]" />
        </Anchor>
    );
}

/** Botón secundario con borde. */
export function OutlineButton({
    href,
    children,
    className = 'px-[24px] py-[18.5px] text-[14px]',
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
            className={`flex shrink-0 items-center justify-center rounded-[8px] border border-solid border-[#cad5e2] ${className}`}
        >
            <span className="font-arial text-trim leading-[20px] font-bold whitespace-nowrap text-[#0f172b]">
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
    arrowClassName = 'size-[7.333px]',
    arrowInset,
    className = 'gap-[9px]',
    textClassName = 'text-[12px]',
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
        <a href={href} className={`flex shrink-0 items-center ${className}`}>
            <span
                className={`font-arial text-trim leading-[20px] font-bold whitespace-nowrap text-[#133260] ${textClassName}`}
            >
                {children}
            </span>
            <Glyph src={arrow} className={arrowClassName} inset={arrowInset} />
        </a>
    );
}
