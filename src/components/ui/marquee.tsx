"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Star } from "lucide-react";

interface MarqueeProps {
    children: React.ReactNode;
    direction?: "left" | "right";
    speed?: number;
    pauseOnHover?: boolean;
    className?: string;
}

export const Marquee = ({
    children,
    direction = "left",
    speed = 50,
    pauseOnHover = true,
    className = "",
}: MarqueeProps) => {
    const [contentWidth, setContentWidth] = useState(0);
    const contentRef = useRef<HTMLDivElement>(null);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (contentRef.current) {
            setContentWidth(contentRef.current.scrollWidth);
        }
    }, [children]);

    return (
        <div
            className={cn("overflow-hidden relative", className)}
            onMouseEnter={() => pauseOnHover && setIsPaused(true)}
            onMouseLeave={() => pauseOnHover && setIsPaused(false)}
        >
            <div
                className="flex min-w-full gap-4"
                style={{
                    transform: `translateX(${direction === "left" ? "-" : ""}${isPaused ? 0 : 0}px)`, // Simplified transform, actual animation is keyframes
                    animation: `scroll-${direction} ${contentWidth / speed}s linear infinite`,
                    animationPlayState: isPaused ? "paused" : "running",
                } as React.CSSProperties}
            >
                <div ref={contentRef} className="flex gap-4 shrink-0">
                    {children}
                </div>
                <div className="flex gap-4 shrink-0">{children}</div>
            </div>

            <style jsx global>{`
        @keyframes scroll-left {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes scroll-right {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
      `}</style>
        </div>
    );
};

interface ReviewCardProps {
    avatar: string;
    name: string;
    rating: number;
    review: string;
}

export const ReviewCard = ({ avatar, name, rating, review }: ReviewCardProps) => (
    <div className="w-80 p-6 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 shadow-lg hover:bg-white/10 transition-colors">
        <div className="flex items-center gap-3 mb-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src={avatar}
                alt={name}
                className="w-10 h-10 rounded-full object-cover border border-white/20"
            />
            <div>
                <h3 className="font-semibold text-white">{name}</h3>
                <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                            key={i}
                            className={`w-4 h-4 ${i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-600"}`}
                        />
                    ))}
                </div>
            </div>
        </div>
        <p className="text-sm text-gray-300 leading-relaxed">{review}</p>
    </div>
);
