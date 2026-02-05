
import React, { useEffect, useRef } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: 'fade' | 'slide-up' | 'slide-left' | 'slide-right';
  className?: string;
}

const ScrollReveal: React.FC<ScrollRevealProps> = ({ 
  children, 
  variant = 'slide-up',
  className = '' 
}) => {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const getVariantClass = () => {
    switch (variant) {
      case 'slide-left': return 'reveal-left';
      case 'slide-right': return 'reveal-right';
      default: return 'reveal';
    }
  };

  return (
    <div ref={elementRef} className={`${getVariantClass()} ${className}`}>
      {children}
    </div>
  );
};

export default ScrollReveal;
