import { forwardRef, useEffect, useRef, useState } from 'react';

const ScrollReveal = forwardRef(function ScrollReveal({
    children,
    className = '',
    direction = 'up',
    delay = 0,
    duration = 800,
    threshold = 0.15,
    once = true,
    as: Component = 'div',
}, ref) {
    const [isVisible, setIsVisible] = useState(false);
    const [reducedMotion, setReducedMotion] = useState(false);
    const localRef = useRef(null);

    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        const updatePreference = () => setReducedMotion(mediaQuery.matches);

        updatePreference();

        if (typeof mediaQuery.addEventListener === 'function') {
            mediaQuery.addEventListener('change', updatePreference);
            return () => mediaQuery.removeEventListener('change', updatePreference);
        }

        mediaQuery.addListener(updatePreference);
        return () => mediaQuery.removeListener(updatePreference);
    }, []);

    useEffect(() => {
        if (reducedMotion) {
            setIsVisible(true);
            return;
        }

        const node = localRef.current;
        if (!node) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                        if (once) {
                            observer.unobserve(node);
                        }
                    }
                });
            },
            {
                threshold,
                rootMargin: '0px 0px -8% 0px',
            }
        );

        observer.observe(node);

        return () => observer.disconnect();
    }, [once, reducedMotion, threshold]);

    const transformInitial = () => {
        if (direction === 'left') return '-translate-x-[30px]';
        if (direction === 'right') return 'translate-x-[30px]';
        if (direction === 'down') return 'translate-y-[30px]';
        if (direction === 'scale') return 'scale-[0.95]';
        return '-translate-y-[30px]';
    };

    const transformVisible = () => {
        if (direction === 'left' || direction === 'right') return 'translate-x-0';
        if (direction === 'scale') return 'scale-100';
        return 'translate-y-0';
    };

    const durationClass = duration <= 500 ? 'duration-500' : duration <= 800 ? 'duration-800' : 'duration-1000';

    const transitionClasses = reducedMotion
        ? 'transition-none'
        : `opacity-0 ${isVisible ? 'opacity-100' : ''} ${isVisible ? transformVisible() : transformInitial()} transition-all ${durationClass} ease-[cubic-bezier(0.22,1,0.36,1)]`;

    return (
        <Component
            ref={(node) => {
                localRef.current = node;
                if (typeof ref === 'function') {
                    ref(node);
                } else if (ref) {
                    ref.current = node;
                }
            }}
            className={`overflow-hidden ${transitionClasses} ${className}`.trim()}
            style={{
                transitionDelay: `${delay}ms`,
            }}
        >
            {children}
        </Component>
    );
});

export default ScrollReveal;
