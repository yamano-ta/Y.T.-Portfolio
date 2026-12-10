import React from "react";
import { useInView } from "react-intersection-observer";

export function ScrollFadeInUp({ children }: { children: React.ReactNode }) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.6,
  });

  return (
    <div
      ref={ref}
      className={`transition-all duration-800 ease-out ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      {children}
    </div>
  );
}
