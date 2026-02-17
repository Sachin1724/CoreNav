
import React from 'react';
import { PRODUCTS } from '../data/products';

const ReferenceImages: React.FC = () => {
    // Collect all images from all products
    const allImages = PRODUCTS.flatMap(product =>
        product.gallery.map((img, index) => ({
            src: img,
            label: `${product.name} - Image ${index + 1}`,
            productName: product.name
        }))
    );

    return (
        <div className="pt-24 pb-20 min-h-screen bg-black text-white">
            <div className="container mx-auto px-6">
                <h1 className="text-4xl font-black font-heading mb-8 text-yellow-500 uppercase">Reference Images</h1>
                <p className="text-gray-400 mb-12 border-l-4 border-yellow-500 pl-4">
                    Collection of all product images and generated closeups for review.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {allImages.map((img, idx) => (
                        <div key={idx} className="bg-zinc-900 rounded-xl overflow-hidden border border-white/10 group hover:border-yellow-500/50 transition-colors">
                            <div className="aspect-square relative overflow-hidden">
                                <img
                                    src={img.src}
                                    alt={img.label}
                                    className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute top-2 right-2 bg-black/70 text-yellow-500 text-[10px] uppercase font-bold px-2 py-1 rounded backdrop-blur-sm">
                                    {img.productName}
                                </div>
                            </div>
                            <div className="p-4 border-t border-white/5">
                                <div className="text-xs text-gray-400 font-mono break-all">
                                    {img.src}
                                </div>
                                <div className="mt-1 text-sm font-bold text-white">
                                    {img.label}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ReferenceImages;
