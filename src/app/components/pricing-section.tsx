'use client';
import Content from '@/shared/_components/content';
import React from 'react';
import { motion } from 'framer-motion';
import data from '../../../public/data.json';
import Container from '@/shared/_components/container';
import H1 from '@/shared/_components/h1';

interface Plan {
    name: string;
    price: string;
    description: string;
    features: string[];
    buttonText?: string;
}

interface PricingData {
    title: string;
    subtitle: string;
    plans: Plan[];
}

const pricing: PricingData = data.pricing;

function PricingSection() {
    const [starter, premium] = pricing.plans;

    return (
        <Container id="pricing" className="py-12">
            <H1 className='tracking-tight text-2xl sm:text-3xl md:text-4xl font-extrabold text-white' subtitle={pricing.subtitle}>
                {pricing.title}
            </H1>

            <Content className="mt-8 max-w-4xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch w-full">

                    {/* Starter Kit */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        whileHover={{ y: -3 }}
                        className="w-full p-6 flex flex-col justify-between rounded-2xl bg-[#0c0c0c] border border-white/10 hover:border-white/20 transition-all duration-300"
                    >
                        <div>
                            <div className="flex justify-between items-center mb-4 pb-3 border-b border-white/10">
                                <h3 className="text-lg font-medium text-white">{starter.name}</h3>
                                <div className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs text-neutral-400">
                                    ✓
                                </div>
                            </div>

                            <div className="mb-3">
                                <span className="text-3xl font-bold tracking-tight text-white">{starter.price}</span>
                            </div>

                            <p className="text-neutral-400 text-xs leading-relaxed mb-6 min-h-[36px]">
                                {starter.description}
                            </p>

                            <ul className="space-y-3 mb-6">
                                {starter.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center gap-2.5 text-xs text-neutral-300">
                                        <svg
                                            width="14"
                                            height="14"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            className="shrink-0 text-neutral-400"
                                        >
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <button className="w-full py-2.5 px-4 rounded-xl border border-white/15 bg-white/5 text-white text-xs font-medium hover:bg-white hover:text-black transition-all duration-300">
                            {starter.buttonText || 'Get Started'}
                        </button>
                    </motion.div>

                    {/* Premium (Featured) */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                        whileHover={{ y: -3 }}
                        className="relative w-full p-6 flex flex-col justify-between rounded-2xl bg-[#111111] border border-white/20 hover:border-white/30 transition-all duration-300 shadow-xl"
                    >
                        {/* Badge بسيط وملموم */}
                        <div className="absolute -top-2.5 right-6 bg-white text-black text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-md">
                            Most Popular
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-4 pb-3 border-b border-white/10">
                                <h3 className="text-lg font-medium text-white">{premium.name}</h3>
                                <div className="w-7 h-7 rounded-full bg-white text-black flex items-center justify-center text-xs font-bold">
                                    ★
                                </div>
                            </div>

                            <div className="mb-3">
                                <span className="text-3xl font-bold tracking-tight text-white">{premium.price}</span>
                            </div>

                            <p className="text-neutral-400 text-xs leading-relaxed mb-6 min-h-[36px]">
                                {premium.description}
                            </p>

                            <ul className="space-y-3 mb-6">
                                {premium.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center gap-2.5 text-xs text-neutral-200">
                                        <svg
                                            width="14"
                                            height="14"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            className="shrink-0 text-white"
                                        >
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <button className="w-full py-2.5 px-4 rounded-xl bg-white text-black text-xs font-semibold hover:bg-neutral-200 transition-all duration-300 shadow-sm">
                            {premium.buttonText || 'Book a Call'}
                        </button>
                    </motion.div>

                </div>
            </Content>
        </Container>
    );
}

export default React.memo(PricingSection);