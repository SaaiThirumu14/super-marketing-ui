"use client";

import { Navigation } from "@/components/ui/navigation";
import { GradientBackground } from "@/components/ui/gradient-background";
import { FadeIn, FadeInStagger } from "@/components/ui/fade-in";
import { SmokeEffect } from "@/components/ui/smoke-effect";
import { Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission
        console.log("Form submitted:", formData);
    };

    return (
        <div className="min-h-screen bg-black text-white relative">
            <GradientBackground />
            <Navigation />

            <div className="container mx-auto px-6 pt-32 pb-20">
                <div className="max-w-6xl mx-auto">
                    <FadeIn>
                        <div className="text-center mb-16">
                            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
                                Get In Touch
                            </h1>
                            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                                Have a project in mind? Let's discuss how we can help transform your business.
                            </p>
                        </div>
                    </FadeIn>

                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Contact Info */}
                        <FadeInStagger>
                            <FadeIn>
                                <div className="space-y-8">
                                    <h2 className="text-3xl font-bold mb-8">Contact Information</h2>

                                    <div className="flex items-start gap-4 p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300">
                                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                                            <Mail className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold mb-1">Email</h3>
                                            <p className="text-gray-400">contact@supermarketing.com</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4 p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300">
                                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                                            <Phone className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold mb-1">Phone</h3>
                                            <p className="text-gray-400">+1 (555) 123-4567</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4 p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300">
                                        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                                            <MapPin className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold mb-1">Location</h3>
                                            <p className="text-gray-400">123 Marketing Street, Digital City, DC 12345</p>
                                        </div>
                                    </div>

                                    {/* Interactive Smoke Effect Area */}
                                    <div className="relative h-64 rounded-xl overflow-hidden border border-white/10">
                                        <SmokeEffect color="#8b5cf6" particlesPerEmit={3} />
                                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                            <p className="text-sm text-gray-400">Move your mouse here</p>
                                        </div>
                                    </div>
                                </div>
                            </FadeIn>
                        </FadeInStagger>

                        {/* Contact Form */}
                        <FadeIn>
                            <div className="relative">
                                <form onSubmit={handleSubmit} className="space-y-6 p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-md border border-white/20">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium mb-2 text-gray-300">
                                            Your Name
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all text-white placeholder-gray-500"
                                            placeholder="John Doe"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium mb-2 text-gray-300">
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all text-white placeholder-gray-500"
                                            placeholder="john@example.com"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium mb-2 text-gray-300">
                                            Your Message
                                        </label>
                                        <textarea
                                            id="message"
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            rows={6}
                                            className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all text-white placeholder-gray-500 resize-none"
                                            placeholder="Tell us about your project..."
                                            required
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-white font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105"
                                    >
                                        Send Message
                                    </button>
                                </form>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </div>
        </div>
    );
}
