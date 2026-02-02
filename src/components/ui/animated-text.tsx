"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
    text: string;
    className?: string;
    textClassName?: string;
    as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "div";
    duration?: number;
    delay?: number;
}

export function AnimatedText({
    text,
    className,
    textClassName,
    as: Component = "h1",
    duration = 0.5,
    delay = 0,
}: AnimatedTextProps) {
    const words = text.split(" ");

    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.12, delayChildren: delay * i },
        }),
    };

    const child = {
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
        hidden: {
            opacity: 0,
            y: 20,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
    };

    return (
        <motion.div
            className={cn("relative", className)}
            variants={container}
            initial="hidden"
            animate="visible"
            viewport={{ once: true }}
        >
            <Component className={cn(textClassName)}>
                {words.map((word, index) => (
                    <motion.span
                        variants={child}
                        key={`${word}-${index}`}
                        className="inline-block mr-[0.25em]"
                    >
                        {word}
                    </motion.span>
                ))}
            </Component>
        </motion.div>
    );
}
