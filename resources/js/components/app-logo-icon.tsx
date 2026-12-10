import type { HTMLAttributes } from 'react';
import { BRAND_LOGO_SRC } from '@/components/brand-logo';

export default function AppLogoIcon({
    className = '',
    ...props
}: HTMLAttributes<HTMLSpanElement>) {
    return (
        <span
            {...props}
            aria-hidden="true"
            className={`relative inline-block aspect-square shrink-0 overflow-hidden ${className}`}
        >
            <img
                src={BRAND_LOGO_SRC}
                alt=""
                width={3300}
                height={2700}
                className="pointer-events-none absolute top-0 left-1/2 h-[140%] w-auto max-w-none -translate-x-1/2"
            />
        </span>
    );
}
