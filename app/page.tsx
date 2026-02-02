"use client";

import { AnimatedText } from "@/components/ui/animated-text";
import { GradientBackground } from "@/components/ui/gradient-background";
import { Navigation } from "@/components/ui/navigation";
import { RevealText, ScrollRevealParagraph } from "@/components/ui/scroll-reveal";
import { FadeIn, FadeInStagger } from "@/components/ui/fade-in";
import { Marquee, ReviewCard } from "@/components/ui/marquee";
import { Sparkles, Zap, Target, TrendingUp } from "lucide-react";
import Link from "next/link";

const reviews = [
  {
    id: 1,
    name: "Sarah Johnson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
    rating: 5,
    review: "This product exceeded my expectations! The quality is outstanding and the customer service was excellent.",
  },
  {
    id: 2,
    name: "Michael Chen",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=michael",
    rating: 5,
    review: "Great value for money. Would definitely recommend to others looking for a reliable solution.",
  },
  {
    id: 3,
    name: "Emma Davis",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emma",
    rating: 5,
    review: "Absolutely love it! The features are exactly what I needed, and it's so easy to use.",
  },
  {
    id: 4,
    name: "James Wilson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=james",
    rating: 4,
    review: "Very impressed with the quality and attention to detail. A fantastic product overall.",
  },
];

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Analytics",
    description: "Leverage cutting-edge AI to understand your audience and optimize campaigns in real-time.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Deploy campaigns in minutes, not hours. Our platform is built for speed and efficiency.",
  },
  {
    icon: Target,
    title: "Precision Targeting",
    description: "Reach the right audience at the right time with our advanced targeting algorithms.",
  },
  {
    icon: TrendingUp,
    title: "Growth Focused",
    description: "Track your growth metrics and scale your business with data-driven insights.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <GradientBackground />
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="container mx-auto text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 border border-purple-500/30 rounded-full px-4 py-2 mb-8 bg-purple-500/10 backdrop-blur-sm">
              <span className="bg-purple-600 text-xs px-3 py-1 rounded-full font-semibold">NEW</span>
              <span className="text-sm text-purple-200">Try 30 days free trial option</span>
            </div>
          </FadeIn>

          <div className="max-w-5xl mx-auto mb-8">
            <AnimatedText
              text="Transform Your Business with AI-Powered Marketing"
              className="mb-6"
              textClassName="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400"
              duration={0.6}
            />
          </div>

          <FadeIn>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-12">
              Create, customize, and launch campaigns faster than ever with intelligent design powered by cutting-edge AI technology.
            </p>
          </FadeIn>

          <FadeIn>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/contact"
                className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full text-white font-semibold overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Get Started Free
                  <Sparkles className="w-5 h-5" />
                </span>
              </Link>
              <Link
                href="/features"
                className="px-8 py-4 border border-white/20 rounded-full text-white font-semibold hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
              >
                Learn More
              </Link>
            </div>
          </FadeIn>

          {/* Trusted By Section */}
          <FadeIn>
            <div className="mt-20">
              <p className="text-sm text-gray-400 mb-8">Trusted by industry leaders</p>
              <div className="flex flex-wrap items-center justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="h-8" src="https://saasly.prebuiltui.com/assets/companies-logo/framer.svg" alt="Framer" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="h-8" src="https://saasly.prebuiltui.com/assets/companies-logo/microsoft.svg" alt="Microsoft" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="h-8" src="https://saasly.prebuiltui.com/assets/companies-logo/walmart.svg" alt="Walmart" />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-32 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-20">
            <RevealText triggerOnView className="text-sm text-purple-400 font-semibold mb-4">
              FEATURES
            </RevealText>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Everything You Need to <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">Succeed</span>
            </h2>
            <ScrollRevealParagraph
              paragraph="Powerful tools and features designed to help you grow your business and reach your goals faster than ever before."
              className="text-gray-400 max-w-2xl mx-auto"
            />
          </div>

          <FadeInStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <FadeIn key={index}>
                <div className="group p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:bg-white/10 hover:scale-105">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                </div>
              </FadeIn>
            ))}
          </FadeInStagger>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Loved by <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">Thousands</span>
            </h2>
            <p className="text-gray-400 text-lg">See what our customers have to say</p>
          </div>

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
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-6">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-xl rounded-3xl p-12 border border-white/10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of companies already growing with our platform
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full text-white font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105"
            >
              Start Free Trial
              <Sparkles className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/10 py-12 px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600 mb-4">
                SuperMarketing
              </h3>
              <p className="text-gray-400 text-sm">
                Transform your business with AI-powered marketing solutions.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link href="/features" className="hover:text-white transition-colors">Features</Link></li>
                <li><Link href="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
                <li><Link href="/testimonials" className="hover:text-white transition-colors">Testimonials</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link href="#" className="hover:text-white transition-colors">About</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Blog</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link href="#" className="hover:text-white transition-colors">Privacy</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Terms</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2026 SuperMarketing. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
