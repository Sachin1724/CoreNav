
import React, { useState } from 'react';
import { ProductDetails } from '../data/products';

interface ProductDetailPageProps {
    product: ProductDetails;
    onBack: () => void;
}

const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ product, onBack }) => {
    const [activeImage, setActiveImage] = useState(product.gallery[0] || product.image);

    return (
        <div className="pt-24 pb-20 min-h-screen bg-black text-white">
            <div className="container mx-auto px-6">

                {/* Breadcrumb / Back */}
                <button
                    onClick={onBack}
                    className="mb-8 flex items-center text-gray-400 hover:text-yellow-500 transition-colors uppercase text-xs font-bold tracking-widest"
                >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to Catalog
                </button>

                <div className="flex flex-col lg:flex-row gap-12">

                    {/* Left Column: Gallery */}
                    <div className="w-full lg:w-3/5 space-y-6">
                        <div className="aspect-[4/3] bg-zinc-900 rounded-3xl overflow-hidden border border-white/5 relative group">
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-yellow-500/10 via-transparent to-transparent opacity-50" />
                            <img
                                src={activeImage}
                                alt={product.name}
                                className="w-full h-full object-contain p-8 transform transition-transform duration-500 hover:scale-105"
                            />
                        </div>

                        {/* Thumbnail Strip */}
                        <div className="grid grid-cols-4 gap-4">
                            {product.gallery.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveImage(img)}
                                    className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${activeImage === img ? 'border-yellow-500' : 'border-transparent hover:border-white/20'} bg-zinc-900`}
                                >
                                    <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Info & Specs */}
                    <div className="w-full lg:w-2/5">
                        <div className="sticky top-32">

                            {/* Header */}
                            <div className="mb-6">
                                <div className="flex items-center space-x-3 mb-4">
                                    <span className={`px-3 py-1 text-[10px] font-bold tracking-widest uppercase text-black ${product.isEnterprise ? 'bg-yellow-500' : 'bg-white'}`}>
                                        {product.isEnterprise ? 'Enterprise' : 'Consumer'}
                                    </span>
                                    {product.rating && (
                                        <div className="flex items-center space-x-1 text-yellow-500 text-xs">
                                            <span>★</span>
                                            <span className="font-bold">{product.rating}</span>
                                            <span className="text-gray-500">({product.reviews} reviews)</span>
                                        </div>
                                    )}
                                </div>

                                <h1 className="text-4xl md:text-5xl font-black font-heading mb-2 leading-tight">{product.name}</h1>
                                <p className="text-yellow-500 text-sm font-mono tracking-wider mb-6">{product.tagline}</p>
                                <p className="text-gray-400 leading-relaxed mb-6 border-l-2 border-yellow-500/30 pl-4">
                                    {product.description}
                                </p>

                                <div className="text-sm text-gray-500 mb-8 italic">"{product.visualIdentity}"</div>

                                <div className="text-3xl font-bold font-mono text-white mb-8">{product.price}</div>

                                <div className="flex space-x-4 mb-12">
                                    <button className="flex-1 bg-yellow-500 text-black font-bold uppercase tracking-widest py-4 rounded-full hover:bg-yellow-400 transition-colors">
                                        {product.isEnterprise ? 'Contact Sales' : 'Buy Now'}
                                    </button>
                                    <button className="px-6 border border-white/20 rounded-full hover:bg-white/10 transition-colors">
                                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            {/* Specs Accordion/List */}
                            <div className="border-t border-white/10 pt-8">
                                <h3 className="font-bold uppercase tracking-widest text-sm mb-6 text-white">Technical Specifications</h3>
                                <div className="space-y-4">
                                    {Object.entries(product.specs).map(([key, value]) => (
                                        <div key={key} className="flex justify-between items-start py-3 border-b border-white/5">
                                            <span className="text-xs uppercase text-gray-500 tracking-wider font-bold w-1/3">
                                                {key.replace(/([A-Z])/g, ' $1').trim()}
                                            </span>
                                            <span className="text-sm text-gray-200 font-mono w-2/3 text-right">{value}</span>
                                        </div>
                                    ))}
                                    <div className="pt-4">
                                        <h4 className="text-xs uppercase text-gray-500 tracking-wider font-bold mb-3">Key Features</h4>
                                        <ul className="space-y-2">
                                            {product.features.map((feature, idx) => (
                                                <li key={idx} className="text-sm text-gray-300 flex items-start">
                                                    <span className="text-yellow-500 mr-2">•</span> {feature}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailPage;
