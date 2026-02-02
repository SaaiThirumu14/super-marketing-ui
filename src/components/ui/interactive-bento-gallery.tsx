"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface MediaItem {
    id: number;
    type: string;
    title: string;
    desc: string;
    url: string;
    span: string;
}

interface InteractiveBentoGalleryProps {
    mediaItems: MediaItem[];
    title: string;
    description: string;
}

export const InteractiveBentoGallery = ({
    mediaItems,
    title,
    description,
}: InteractiveBentoGalleryProps) => {
    const [hoveredId, setHoveredId] = useState<number | null>(null);

    return (
        <div className="container mx-auto px-4 py-20">
            <div className="text-center mb-16">
                <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 mb-4">
                    {title}
                </h2>
                <p className="text-muted-foreground text-lg">{description}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
                {mediaItems.map((item) => (
                    <motion.div
                        key={item.id}
                        className={cn(
                            "relative rounded-xl overflow-hidden cursor-pointer group",
                            item.span,
                            "h-full w-full"
                        )}
                        layoutId={`card-${item.id}`}
                        onMouseEnter={() => setHoveredId(item.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        {item.type === "video" ? (
                            <video
                                src={item.url}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                autoPlay
                                muted
                                loop
                                playsInline
                            />
                        ) : (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                                src={item.url}
                                alt={item.title}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                        )}

                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                            <h3 className="text-white text-xl font-semibold translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                {item.title}
                            </h3>
                            <p className="text-white/80 text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                                {item.desc}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};
