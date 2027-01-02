"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import HeroSection from "./hero-section";
import FeaturesSection from "./features-section";
import WhyChooseUs from "./why-choose-us";
import FaqSection from "./faq-section";
import CtaSection from "./cta-section";
import ProductCards from "@/features/marketing/product-cards";
import ClientSection from "./client-section";

// Main Home Page Component
export default function Home() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end end"],
    });

    const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.2]);
    const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);

    return (
        <main ref={ref} className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white overflow-hidden">
            <motion.div style={{ opacity, scale }}>
                <HeroSection />
            </motion.div>

            <section id="products" className="scroll-mt-24 container mx-auto px-4 py-20">
                <h2 className="gradient-text mb-8 text-center text-3xl font-bold">Tools to run and grow your business</h2>
                <ProductCards />
                <div className="mt-8 flex flex-wrap gap-5">
                    <Link className="font-semibold text-emerald-200 underline" href="/merchandise">Explore TGSSC Supply Co.</Link>
                    <a className="font-semibold text-violet-200 underline" href="https://anjiniso.thirdgenerationstudios.com">Discover Anjin Iso, our affiliated creative brand</a>
                </div>
            </section>

            <ClientSection />
            <FeaturesSection />
            <WhyChooseUs />
            <FaqSection />
            <CtaSection />
        </main>
    );
}
