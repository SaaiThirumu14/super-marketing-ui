"use client";

import { Navigation } from "@/components/ui/navigation";
import { GradientBackground } from "@/components/ui/gradient-background";
import { FadeIn, FadeInStagger } from "@/components/ui/fade-in";
import { Sparkles, Zap, Target, TrendingUp, Shield, Rocket, BarChart, Users } from "lucide-react";
import { ScrollRevealParagraph } from "@/components/ui/scroll-reveal";

const features = [
    {
        icon: Sparkles,
        title: "AI-Powered Analytics",
        description: "Leverage cutting-edge AI to understand your audience and optimize campaigns in real-time. Get actionable insights that drive results.",
        color: "from-blue-500 to-cyan-500",
    },
    {
        icon: Zap,
        title: "Lightning Fast Performance",
        description: "Deploy campaigns in minutes, not hours. Our platform is built for speed and efficiency with instant updates and real-time tracking.",
        color: "from-yellow-500 to-orange-500",
    },
    {
        icon: Target,
        title: "Precision Targeting",
        description: "Reach the right audience at the right time with our advanced targeting algorithms. Maximize ROI with data-driven decisions.",
        color: "from-purple-500 to-pink-500",
    },
    {
        icon: TrendingUp,
        title: "Growth Focused",
        description: "Track your growth metrics and scale your business with comprehensive analytics. Monitor KPIs and optimize for success.",
        color: "from-green-500 to-emerald-500",
    },
    {
        icon: Shield,
        title: "Enterprise Security",
        description: "Bank-level encryption and security protocols to keep your data safe. GDPR compliant and SOC 2 certified.",
        color: "from-red-500 to-rose-500",
    },
    {
        icon: Rocket,
        title: "Rapid Deployment",
        description: "Get started in minutes with our intuitive onboarding process. No technical expertise required.",
        color: "from-indigo-500 to-blue-500",
    },
    {
        icon: BarChart,
        title: "Advanced Reporting",
        description: "Beautiful, customizable dashboards with real-time data visualization. Export reports in multiple formats.",
        color: "from-violet-500 to-purple-500",
    },
    {
        icon: Users,
        title: "Team Collaboration",
        description: "Work seamlessly with your team. Assign roles, share insights, and collaborate in real-time.",
        color: "from-teal-500 to-cyan-500",
    },
];

export default function FeaturesPage() {
    return (
        <div className="min-h-screen bg-black text-white">
            <GradientBackground />
            <Navigation />

            <div className="container mx-auto px-6 pt-32 pb-20">
                <FadeIn>
                    <div className="text-center mb-20">
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
                            Powerful Features
                        </h1>
                        <ScrollRevealParagraph
                            paragraph="Everything you need to succeed in modern digital marketing. Our comprehensive suite of tools helps you grow faster and smarter."
                            className="text-xl text-gray-400 max-w-3xl mx-auto"
                        />
                    </div>
                </FadeIn>

                <FadeInStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                    {features.map((feature, index) => (
                        <FadeIn key={index}>
                            <div className="group relative p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-purple-500/50 transition-all duration-500 hover:bg-white/10 hover:scale-105 overflow-hidden">
                                {/* Gradient overlay on hover */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                                <div className="relative z-10">
                                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                                        <feature.icon className="w-8 h-8 text-white" />
                                    </div>
                                    <h3 className="text-2xl font-semibold mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-600 transition-all duration-300">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </FadeInStagger>

                {/* Additional Info Section */}
                <FadeIn>
                    <div className="mt-32 text-center max-w-4xl mx-auto">
                        <div className="p-12 rounded-3xl bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-xl border border-white/10">
                            <h2 className="text-4xl font-bold mb-6">
                                Ready to Experience These Features?
                            </h2>
                            <p className="text-xl text-gray-300 mb-8">
                                Join thousands of companies already using our platform to grow their business
                            </p>
                            <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full text-white font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105">
                                Start Free Trial
                            </button>
                        </div>
                    </div>
                </FadeIn>
            </div>
        </div>
    );
}
