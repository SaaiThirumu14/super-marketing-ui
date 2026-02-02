"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion, useInView, MotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

// --- ScrollRevealParagraph ---

const KEY_PREFIX_LENGTH = 3;

export interface ScrollRevealParagraphProps {
    paragraph: string;
    className?: string;
}

export function ScrollRevealParagraph({
    paragraph,
    className = "",
}: ScrollRevealParagraphProps) {
    const container = useRef<HTMLParagraphElement>(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start 0.9", "start 0.25"],
    });

    const words = paragraph.split(" ");

    return (
        <p className={cn("text-lg leading-relaxed", className)} ref={container}>
            {words.map((word, i) => {
                const start = i / words.length;
                const end = start + 1 / words.length;
                return (
                    <Word
                        key={`word-${i}-${word.slice(0, KEY_PREFIX_LENGTH)}`}
                        progress={scrollYProgress}
                        range={[start, end]}
                    >
                        {word}
                    </Word>
                );
            })}
        </p>
    );
}

interface WordProps {
    children: string;
    progress: MotionValue<number>;
    range: [number, number];
}

const Word = ({ children, progress, range }: WordProps) => {
    const shouldReduceMotion = useReducedMotion();
    const opacity = useTransform(
        progress,
        range,
        shouldReduceMotion ? [1, 1] : [0, 1]
    );

    return (
        <span className="relative mr-2 inline-block">
            {shouldReduceMotion ? null : (
                <span className="text-foreground/10 absolute inset-0 select-none opacity-20">{children}</span>
            )}
            <motion.span
                className="relative text-foreground"
                style={{ opacity }}
            >
                {children}
            </motion.span>
        </span>
    );
};


// --- RevealText (Directional) ---

export interface RevealTextProps {
    children: string;
    direction?: "up" | "down" | "left" | "right";
    delay?: number;
    triggerOnView?: boolean;
    className?: string;
    duration?: number;
}

const REVEAL_ANIMATION_DURATION_S = 0.5;
const MILLISECONDS_TO_SECONDS = 1000;

const directionVariants = {
    up: { y: 24, opacity: 0 },
    down: { y: -24, opacity: 0 },
    left: { x: 24, opacity: 0 },
    right: { x: -24, opacity: 0 },
};

export const RevealText: React.FC<RevealTextProps> = ({
    children,
    direction = "up",
    delay = 0,
    triggerOnView = false,
    className = "",
    duration = REVEAL_ANIMATION_DURATION_S,
}) => {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true });
    const shouldReduceMotion = useReducedMotion();
    const animate = (!triggerOnView || inView) && !shouldReduceMotion;

    return (
        <motion.span
            animate={
                shouldReduceMotion || !animate
                    ? { opacity: 1, x: 0, y: 0 }
                    : { x: 0, y: 0, opacity: 1 }
            }
            className={cn("inline-block", className)}
            initial={
                shouldReduceMotion ? { opacity: 1 } : directionVariants[direction]
            }
            ref={ref}
            transition={
                shouldReduceMotion
                    ? { duration: 0 }
                    : {
                        duration: duration,
                        delay: delay / MILLISECONDS_TO_SECONDS,
                        ease: "easeOut"
                    }
            }
        >
            {children}
        </motion.span>
    );
};
