import { Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

type Props = {
    href: string | { url: string };
    children: ReactNode;
    className?: string;
    as?: 'button';
    presentationHref?: string;
    presentationLabel?: ReactNode;
};

export function PresentationLink({
    href,
    children,
    className,
    as,
    presentationHref,
    presentationLabel,
}: Props) {
    const { presentationMode } = usePage().props;

    if (presentationMode) {
        return presentationHref ? (
            <Link href={presentationHref} className={className}>
                {presentationLabel ?? children}
            </Link>
        ) : null;
    }

    return (
        <Link
            href={typeof href === 'string' ? href : href.url}
            as={as}
            className={className}
        >
            {children}
        </Link>
    );
}
