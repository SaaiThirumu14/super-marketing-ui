"use client";

import { Navigation } from "@/components/ui/navigation";
import { GradientBackground } from "@/components/ui/gradient-background";
import { FadeIn } from "@/components/ui/fade-in";
import { Marquee, ReviewCard } from "@/components/ui/marquee";
import { Star } from "lucide-react";

const reviews = [
    {
        id: 1,
        name: "Sarah Johnson",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
        rating: 5,
        review: "This product exceeded my expectations! The quality is outstanding and the customer service was excellent. I've seen a 300% increase in engagement.",
    },
    {
        id: 2,
        name: "Michael Chen",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=michael",
        rating: 5,
        review: "Great value for money. Would definitely recommend to others looking for a reliable solution. The ROI has been incredible.",
    },
    {
        id: 3,
        name: "Emma Davis",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emma",
        rating: 5,
        review: "Absolutely love it! The features are exactly what I needed, and it's so easy to use. Game changer for our marketing team.",
    },
    {
        id: 4,
        name: "James Wilson",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=james",
        rating: 4,
        review: "Very impressed with the quality and attention to detail. A fantastic product overall. Support team is incredibly responsive.",
    },
    {
        id: 5,
        name: "Lisa Anderson",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=lisa",
        rating: 5,
        review: "The best marketing platform we've used. Intuitive interface and powerful features. Our conversion rate doubled in just 3 months.",
    },
    {
        id: 6,
        name: "David Martinez",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=david",
        rating: 5,
        review: "Outstanding platform! The analytics are incredibly detailed and the automation features save us hours every week.",
    },
];

const stats = [
    { value: "10K+", label: "Happy Customers" },
    { value: "98%", label: "Satisfaction Rate" },
    { value: "50M+", label: "Campaigns Launched" },
    { value: "24/7", label: "Support Available" },
];

export default function TestimonialsPage() {
    return (
        <div className="min-h-screen bg-black text-white">
            <GradientBackground />
            <Navigation />

            <div className="container mx-auto px-6 pt-32 pb-20">
                <FadeIn>
                    <div className="text-center mb-20">
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
                            What Our Customers Say
                        </h1>
                        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                            Join thousands of satisfied customers who have transformed their business with our platform
                        </p>
                    </div>
                </FadeIn>

                {/* Stats Section */}
                <FadeIn>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 max-w-5xl mx-auto">
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300">
                                <div className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600 mb-2">
                                    {stat.value}
                                </div>
                                <div className="text-gray-400 text-sm md:text-base">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </FadeIn>

                {/* Reviews Marquee */}
                <div className="space-y-8">
                    <Marquee direction="left" speed={30} className="py-4">
                        {reviews.map((review) => (
                            <ReviewCard
                                key={review.id}
                                avatar={review.avatar}
                                name={review.name}
                                rating={review.rating}
                                review={review.review}
                            />
                        ))}
                    </Marquee>

                    <Marquee direction="right" speed={25} className="py-4">
                        {reviews.slice().reverse().map((review) => (
                            <ReviewCard
                                key={`reverse-${review.id}`}
                                avatar={review.avatar}
                                name={review.name}
                                rating={review.rating}
                                review={review.review}
                            />
                        ))}
                    </Marquee>
                </div>

                {/* Featured Testimonial */}
                <FadeIn>
                    <div className="mt-20 max-w-4xl mx-auto">
                        <div className="p-12 rounded-3xl bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-xl border border-white/10">
                            <div className="flex items-center gap-4 mb-6">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=featured"
                                    alt="Featured"
                                    className="w-20 h-20 rounded-full border-2 border-purple-500"
                                />
                                <div>
                                    <h3 className="text-2xl font-bold">Alex Thompson</h3>
                                    <p className="text-gray-400">CEO, TechStart Inc.</p>
                                    <div className="flex gap-1 mt-2">
                                        {Array.from({ length: 5 }).map((_, i) => (
                                            <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <blockquote className="text-xl text-gray-300 leading-relaxed italic">
                                "SuperMarketing has completely transformed how we approach digital marketing. The AI-powered analytics give us insights we never had before, and the automation features have saved our team countless hours. We've seen a 400% increase in qualified leads since switching to this platform. Absolutely recommend it to any business serious about growth."
                            </blockquote>
                        </div>
                    </div>
                </FadeIn>

                {/* CTA Section */}
                <FadeIn>
                    <div className="mt-20 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">
                            Ready to Join Our Success Stories?
                        </h2>
                        <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
                            Start your free trial today and see why thousands of businesses trust us
                        </p>
                        <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full text-white font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105">
                            Start Free Trial
                        </button>
                    </div>
                </FadeIn>
            </div>
        </div>
    );
}
