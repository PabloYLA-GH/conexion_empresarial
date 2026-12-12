import type { ImgHTMLAttributes } from 'react';

export const BRAND_LOGO_SRC = '/images/brand/CILIDER_transparente.png';

export default function BrandLogo({
    className = '',
    alt = 'Cilider',
    ...props
}: ImgHTMLAttributes<HTMLImageElement>) {
    return (
        <img
            {...props}
            src={BRAND_LOGO_SRC}
            alt={alt}
            width={1269}
            height={1240}
            className={`object-contain ${className}`}
        />
    );
}
