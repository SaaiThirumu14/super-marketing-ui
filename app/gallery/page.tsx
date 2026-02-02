"use client";

import { Navigation } from "@/components/ui/navigation";
import { GradientBackground } from "@/components/ui/gradient-background";
import { InteractiveBentoGallery } from "@/components/ui/interactive-bento-gallery";

const mediaItems = [
    {
        id: 1,
        type: "image",
        title: "Creative Design",
        desc: "Stunning visual experiences",
        url: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800",
        span: "md:col-span-1 md:row-span-3 sm:col-span-1 sm:row-span-2",
    },
    {
        id: 2,
        type: "video",
        title: "Motion Graphics",
        desc: "Dynamic video content",
        url: "https://cdn.pixabay.com/video/2024/07/24/222837_large.mp4",
        span: "md:col-span-2 md:row-span-2 col-span-1 sm:col-span-2 sm:row-span-2",
    },
    {
        id: 3,
        type: "image",
        title: "Brand Identity",
        desc: "Professional branding",
        url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800",
        span: "md:col-span-1 md:row-span-3 sm:col-span-2 sm:row-span-2",
    },
    {
        id: 4,
        type: "image",
        title: "Digital Marketing",
        desc: "Strategic campaigns",
        url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800",
        span: "md:col-span-2 md:row-span-2 sm:col-span-1 sm:row-span-2",
    },
    {
        id: 5,
        type: "video",
        title: "Social Media",
        desc: "Engaging content creation",
        url: "https://cdn.pixabay.com/video/2020/07/30/46026-447087782_large.mp4",
        span: "md:col-span-1 md:row-span-3 sm:col-span-1 sm:row-span-2",
    },
    {
        id: 6,
        type: "image",
        title: "Web Design",
        desc: "Modern user interfaces",
        url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
        span: "md:col-span-2 md:row-span-2 sm:col-span-1 sm:row-span-2",
    },
];

export default function GalleryPage() {
    return (
        <div className="min-h-screen bg-black text-white">
            <GradientBackground />
            <Navigation />

            <div className="pt-32 pb-20">
                <InteractiveBentoGallery
                    mediaItems={mediaItems}
                    title="Our Creative Portfolio"
                    description="Explore our collection of stunning designs and campaigns"
                />
            </div>
        </div>
    );
}
