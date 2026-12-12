import type { CSSProperties } from 'react';

export const IMG = '/images/home';

export function HeroImageFrame({
    src,
    alt,
    className,
}: {
    src: string;
    alt: string;
    className: string;
}) {
    return (
        <div className={`relative isolate ${className}`}>
            <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-[2px] translate-x-[10px] -translate-y-[10px] rotate-[2deg] rounded-[18px] border border-[#cad5e2] bg-white shadow-[0_12px_24px_rgba(19,50,96,0.1)]"
            />
            <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-[2px] translate-x-[5px] -translate-y-[5px] -rotate-[1deg] rounded-[18px] border border-[#dbe5ee] bg-white"
            />
            <div className="relative size-full overflow-hidden rounded-[16px] border-[7px] border-white bg-white shadow-[0_16px_32px_rgba(19,50,96,0.12)]">
                <img alt={alt} src={src} className="size-full object-cover" />
            </div>
        </div>
    );
}

type Props = {
    /** Nombre del archivo dentro de public/images/home. */
    src: string;
    /** Clases de tamaño del contenedor (el del diseño en Figma). */
    className: string;
    /** Margen negativo con el que el SVG exportado sobresale del contenedor. */
    inset?: CSSProperties['inset'];
};

/**
 * Ícono SVG exportado de Figma. El archivo incluye el trazo, por lo que
 * sobresale del contenedor con un inset negativo, igual que en el diseño.
 */
export function Glyph({ src, className, inset = '-7.14%' }: Props) {
    return (
        <span className={`relative block shrink-0 ${className}`} aria-hidden>
            <span className="absolute block" style={{ inset }}>
                <img
                    alt=""
                    src={`${IMG}/${src}`}
                    className="block size-full max-w-none"
                />
            </span>
        </span>
    );
}

/** Línea divisoria de 0px de alto exportada de Figma. */
export function HairLine({
    src,
    className = '',
}: {
    src: string;
    className?: string;
}) {
    return (
        <span
            className={`relative block h-0 w-full shrink-0 ${className}`}
            aria-hidden
        >
            <span className="absolute block" style={{ inset: '-0.5px 0' }}>
                <img
                    alt=""
                    src={`${IMG}/${src}`}
                    className="block size-full max-w-none"
                />
            </span>
        </span>
    );
}

/** Ícono que llena su contenedor (inset-0). */
export function FillIcon({
    src,
    className,
}: {
    src: string;
    className: string;
}) {
    return (
        <span className={`relative block shrink-0 ${className}`} aria-hidden>
            <img
                alt=""
                src={`${IMG}/${src}`}
                className="absolute inset-0 block size-full max-w-none"
            />
        </span>
    );
}
