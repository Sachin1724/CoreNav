
import React, { useState } from 'react';
import ProductCard from './ProductCard';
import { PRODUCTS } from '../data/products';

interface ProductsPageProps {
    onProductSelect: (productId: string) => void;
}

const ProductsPage: React.FC<ProductsPageProps> = ({ onProductSelect }) => {
    const [filterCategory, setFilterCategory] = useState<'all' | 'consumer' | 'enterprise'>('all');

    const filteredProducts = PRODUCTS.filter(p =>
        filterCategory === 'all' ? true : p.category === filterCategory
    );

    return (
        <div className="pt-24 pb-20 min-h-screen bg-black">
            <div className="container mx-auto px-6">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 pb-8 border-b border-white/10">
                    <div>
                        <h1 className="text-5xl font-black font-heading text-white mb-2">CATALOG</h1>
                        <p className="text-gray-400">Explore the advanced VIU ADVIK fleet.</p>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row gap-12">
                    {/* Sidebar */}
                    <div className="w-full md:w-64 flex-shrink-0">
                        <div className="sticky top-32">
                            <div className="mb-8">
                                <h3 className="text-white font-bold uppercase tracking-widest text-sm mb-4">Class</h3>
                                <div className="space-y-2">
                                    <label className="flex items-center space-x-3 cursor-pointer group">
                                        <input
                                            type="radio"
                                            name="category"
                                            checked={filterCategory === 'all'}
                                            onChange={() => setFilterCategory('all')}
                                            className="form-radio text-yellow-500 bg-transparent border-gray-600 focus:ring-yellow-500 focus:ring-offset-black"
                                        />
                                        <span className={`text-sm ${filterCategory === 'all' ? 'text-white' : 'text-gray-500 group-hover:text-gray-300'}`}>All Drones</span>
                                    </label>
                                    <label className="flex items-center space-x-3 cursor-pointer group">
                                        <input
                                            type="radio"
                                            name="category"
                                            checked={filterCategory === 'consumer'}
                                            onChange={() => setFilterCategory('consumer')}
                                            className="form-radio text-yellow-500 bg-transparent border-gray-600 focus:ring-yellow-500 focus:ring-offset-black"
                                        />
                                        <span className={`text-sm ${filterCategory === 'consumer' ? 'text-white' : 'text-gray-500 group-hover:text-gray-300'}`}>Consumer</span>
                                    </label>
                                    <label className="flex items-center space-x-3 cursor-pointer group">
                                        <input
                                            type="radio"
                                            name="category"
                                            checked={filterCategory === 'enterprise'}
                                            onChange={() => setFilterCategory('enterprise')}
                                            className="form-radio text-yellow-500 bg-transparent border-gray-600 focus:ring-yellow-500 focus:ring-offset-black"
                                        />
                                        <span className={`text-sm ${filterCategory === 'enterprise' ? 'text-white' : 'text-gray-500 group-hover:text-gray-300'}`}>Enterprise</span>
                                    </label>
                                </div>
                            </div>

                            <div className="mb-8">
                                <h3 className="text-white font-bold uppercase tracking-widest text-sm mb-4">Price Range</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between text-xs text-gray-500">
                                        <span>₹10k</span>
                                        <span>₹10L+</span>
                                    </div>
                                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                                        <div className="h-full w-full bg-yellow-500/50"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Grid */}
                    <div className="flex-grow">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                            {filteredProducts.map(product => (
                                <div key={product.id} onClick={() => onProductSelect(product.id)} className="cursor-pointer">
                                    <ProductCard
                                        {...product}
                                        specs={[]}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductsPage;
