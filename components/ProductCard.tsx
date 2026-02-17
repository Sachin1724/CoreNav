import React from 'react';

interface ProductSpec {
    label: string;
    value: string;
}

interface ProductCardProps {
    id: string;
    name: string;
    tagline: string;
    price: string;
    description: string;
    specs: ProductSpec[];
    image: string;
    visualIdentity: string;
    isEnterprise?: boolean;
    rating?: number;
    reviews?: number;
}

const ProductCard: React.FC<ProductCardProps> = ({
    name,
    price,
    image,
    isEnterprise = false,
    rating = 4.8,
    reviews = 124
}) => {
    return (
        <div className="group relative bg-[#111] rounded-3xl overflow-hidden hover:shadow-[0_0_40px_rgba(234,179,8,0.1)] transition-all duration-300 border border-white/5">
            {/* Badges & Actions */}
            <div className="absolute top-4 left-4 z-10">
                {isEnterprise && (
                    <span className="bg-yellow-500 text-black text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        Enterprise
                    </span>
                )}
            </div>
            <button className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
            </button>

            {/* Image */}
            <div className="h-64 w-full bg-[#0a0a0a] p-6 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-yellow-500/5 rounded-full blur-3xl transform scale-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-contain drop-shadow-2xl transform group-hover:scale-110 transition-transform duration-500"
                />
            </div>

            {/* Content */}
            <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">VIU ADVIK</p>
                        <h3 className="text-white font-heading text-lg leading-tight group-hover:text-yellow-500 transition-colors">{name}</h3>
                    </div>
                </div>

                {/* Rating */}
                <div className="flex items-center space-x-2 mb-4">
                    <div className="flex text-yellow-500 text-xs">
                        {'★'.repeat(5)}
                    </div>
                    <span className="text-gray-400 text-xs font-medium">{rating} ({reviews} reviews)</span>
                </div>

                {/* Price & Action */}
                <div className="flex items-center justify-between mt-6">
                    <div>
                        <span className="block text-white font-bold text-xl">{price}</span>
                    </div>
                    <button className="bg-white text-black hover:bg-yellow-500 transition-colors px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wide">
                        {isEnterprise ? 'Contact' : 'Buy Now'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
