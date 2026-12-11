import { useEffect, useRef } from 'react';

export function useScrollReveal<T extends HTMLElement>() {
    const ref = useRef<T>(null);

    useEffect(() => {
        const element = ref.current;

        if (
            !element ||
            !('IntersectionObserver' in window) ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            return;
        }

        // Sections already on screen stay visible during hydration.
        if (element.getBoundingClientRect().top < window.innerHeight - 16) {
            element.dataset.reveal = 'visible';
            return;
        }

        element.dataset.reveal = 'pending';

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    element.dataset.reveal = 'visible';
                    observer.disconnect();
                }
            },
            { threshold: 0.08, rootMargin: '0px 0px -32px 0px' },
        );

        observer.observe(element);

        return () => {
            observer.disconnect();
            delete element.dataset.reveal;
        };
    }, []);

    return ref;
}
