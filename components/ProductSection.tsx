
import React, { useState } from 'react';
import ProductCard from './ProductCard';

type Segment = 'CONSUMER' | 'ENTERPRISE';

const PRODUCTS = {
    CONSUMER: [
        {
            id: 'neo',
            name: 'VIU ADVIK NEO',
            tagline: 'Nano Cinematic FPV',
            description: 'Entry into the VIU ADVIK ecosystem. Designed for learning, casual cinematic shots, and that immersive FPV feel in a safe, compact package.',
            price: '₹13,000 – ₹15,000',
            image: '/assets/product_advik_neo.png',
            visualIdentity: 'Small, safe, creative.',
            specs: [
                { label: 'Weight', value: '< 150 g' },
                { label: 'Camera', value: '4K (Sony/Samsung)' },
                { label: 'Flight Time', value: '10–12 min' },
                { label: 'Control', value: 'FPV + Assisted' },
                { label: 'Connectivity', value: 'ELRS' },
                { label: 'AI', value: 'Basic Subject Detect' }
            ]
        },
        {
            id: 'v1',
            name: 'VIU ADVIK V1',
            tagline: 'Professional FPV-Plus',
            description: 'The core consumer product bridging hobbyist and professional. True 4K HDR, robust stabilization, and Made in India engineering.',
            price: '₹45,000 – ₹55,000',
            image: '/assets/product_advik_v1.png',
            visualIdentity: 'Calm. Professional. Trustable.',
            specs: [
                { label: 'Weight', value: '< 250 g' },
                { label: 'Camera', value: 'True 4K HDR' },
                { label: 'Flight Time', value: '18–22 min' },
                { label: 'Obstacle', value: 'Forward + Lateral' },
                { label: 'Transmission', value: '1080p Live' },
                { label: 'AI', value: 'Tracking & Detect' }
            ]
        }
    ],
    ENTERPRISE: [
        {
            id: 'v1-e',
            name: 'VIU ADVIK V1-E',
            tagline: 'Enterprise AI Drone',
            description: 'Inspire-class intelligence for wildlife, survey, and security. Features interchangeable payloads and terrain-adaptive flight.',
            price: '₹1.2L – ₹2.5L',
            image: '/assets/product_advik_v1_e.png',
            visualIdentity: 'Powerful. Intelligent. Mission-ready.',
            isEnterprise: true,
            specs: [
                { label: 'Weight', value: '900g – 1.5kg' },
                { label: 'Camera', value: '4K/6K Interchangeable' },
                { label: 'Flight Time', value: '30+ min' },
                { label: 'Sensors', value: 'Vision + Depth + ToF' },
                { label: 'Obstacle', value: 'Full 360°' },
                { label: 'Payload', value: 'Modular / LiDAR' }
            ]
        },
        {
            id: 'atlas',
            name: 'VIU ADVIK ATLAS',
            tagline: 'Heavy-Duty Industrial',
            description: 'Infrastructure and mapping workhorse. A data-first drone built for heavy payloads, long endurance, and precision survey missions.',
            price: '₹4L – ₹8L',
            image: '/assets/product_advik_atlas.png',
            visualIdentity: 'Built to work, not to impress.',
            isEnterprise: true,
            specs: [
                { label: 'Payload', value: '2–5 kg' },
                { label: 'Sensors', value: 'LiDAR, Multispectral' },
                { label: 'Flight Time', value: '35–45 min' },
                { label: 'GNSS', value: 'RTK / PPK' },
                { label: 'AI', value: 'Anomaly Detection' },
                { label: 'Control', value: 'Ground Station' }
            ]
        }
    ]
};

const ProductSection: React.FC = () => {
    const [activeSegment, setActiveSegment] = useState<Segment>('CONSUMER');

    return (
        <section id="products" className="py-24 bg-black relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-yellow-500/5 diagonal-bg pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-500/5 blur-[100px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-black font-heading text-white mb-4">
                        ONE PLATFORM. <span className="text-yellow-500">MULTIPLE CLASSES.</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        From nano-cinematic FPV to heavy-duty industrial survey. Powered by a single unified intelligence stack.
                    </p>

                    {/* Segment Switcher */}
                    <div className="mt-12 inline-flex border border-white/10 bg-white/5 rounded-full p-1 backdrop-blur-sm">
                        {(['CONSUMER', 'ENTERPRISE'] as Segment[]).map((segment) => (
                            <button
                                key={segment}
                                onClick={() => setActiveSegment(segment)}
                                className={`px-8 py-3 rounded-full text-sm font-bold tracking-widest transition-all duration-300 ${activeSegment === segment
                                    ? 'bg-yellow-500 text-black shadow-[0_0_20px_rgba(234,179,8,0.4)]'
                                    : 'text-gray-400 hover:text-white'
                                    }`}
                            >
                                {segment}
                            </button>
                        ))}
                    </div>
                </div>


                {/* Product Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 max-w-6xl mx-auto">
                    {PRODUCTS[activeSegment].map((product) => (
                        <ProductCard key={product.id} {...product} />
                    ))}
                </div>

                {/* Precision Engineering / Detail Shots */}
                <div className="mb-20 max-w-6xl mx-auto">
                    <h3 className="text-yellow-500 font-bold uppercase tracking-widest mb-8 text-center">Precision Engineering</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="group relative h-64 overflow-hidden rounded-lg border border-white/10 bg-zinc-900">
                            <img src="/assets/detail_carbon.png" alt="Carbon Fiber" className="w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-100" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex items-end p-6">
                                <div>
                                    <p className="text-yellow-500 text-xs font-bold uppercase tracking-wider mb-1">Material</p>
                                    <p className="text-white font-heading text-xl">Toray Carbon Fiber</p>
                                </div>
                            </div>
                        </div>
                        <div className="group relative h-64 overflow-hidden rounded-lg border border-white/10 bg-zinc-900">
                            <img src="/assets/detail_lens.png" alt="Camera Lens" className="w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-100" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex items-end p-6">
                                <div>
                                    <p className="text-yellow-500 text-xs font-bold uppercase tracking-wider mb-1">Optics</p>
                                    <p className="text-white font-heading text-xl">Sapphire Glass Lens</p>
                                </div>
                            </div>
                        </div>
                        <div className="group relative h-64 overflow-hidden rounded-lg border border-white/10 bg-zinc-900">
                            <img src="/assets/detail_motor.png" alt="Motor Mount" className="w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-100" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex items-end p-6">
                                <div>
                                    <p className="text-yellow-500 text-xs font-bold uppercase tracking-wider mb-1">Propulsion</p>
                                    <p className="text-white font-heading text-xl">High-Torque Motors</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Platform Strategy */}
                <div className="border-t border-white/10 pt-16 mt-16 text-center">
                    <h3 className="text-yellow-500 font-bold uppercase tracking-widest mb-8">Unified Intelligence Architecture</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm font-mono text-gray-400">
                        <div className="p-4 glass-panel border border-white/5 flex flex-col items-center">
                            <span className="text-white text-lg mb-2">🧠</span>
                            <span>Shared AI Logic</span>
                        </div>
                        <div className="p-4 glass-panel border border-white/5 flex flex-col items-center">
                            <span className="text-white text-lg mb-2">👁️</span>
                            <span>Common Vision Stack</span>
                        </div>
                        <div className="p-4 glass-panel border border-white/5 flex flex-col items-center">
                            <span className="text-white text-lg mb-2">🎮</span>
                            <span>Unified Control</span>
                        </div>
                        <div className="p-4 glass-panel border border-white/5 flex flex-col items-center">
                            <span className="text-white text-lg mb-2">☁️</span>
                            <span>Single Service Ecosystem</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductSection;
