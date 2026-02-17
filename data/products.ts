
export interface ProductSpec {
    label: string;
    value: string;
}

export interface ProductDetails {
    id: string;
    name: string;
    tagline: string;
    description: string;
    price: string;
    image: string;
    visualIdentity: string;
    isEnterprise: boolean;
    category: 'consumer' | 'enterprise';
    rating: number;
    reviews: number;
    gallery: string[];
    features: string[];
    specs: {
        weight?: string;
        camera?: string;
        recording?: string;
        flightTime?: string;
        control?: string;
        ai?: string;
        connectivity?: string;
        stabilization?: string;
        obstacleAwareness?: string;
        sensors?: string;
        payload?: string;
        gnss?: string;
        altitudeControl?: string;
    };
}

export const PRODUCTS: ProductDetails[] = [
    {
        id: 'neo',
        name: 'VIU ADVIK NEO',
        tagline: 'Nano Cinematic FPV',
        description: 'Entry into the VIU ADVIK ecosystem. Comparable to DJI Neo class. Designed for learning, casual cinematic shots, and FPV feel.',
        price: '₹13,000 – ₹15,000',
        image: '/assets/neo/product.png',
        visualIdentity: 'Small, safe, creative.',
        isEnterprise: false,
        category: 'consumer',
        rating: 4.8,
        reviews: 342,
        gallery: [
            '/assets/neo/product.png',
            '/assets/neo/detail_motor.png',
            '/assets/neo/product.png',
            '/assets/neo/detail_lens.png'
        ],
        features: [
            'Compact, ducted cinewhoop design',
            'Rounded protective frame',
            'Friendly, non-intimidating appearance',
            'Matte plastic finish'
        ],
        specs: {
            weight: '< 150 g',
            camera: '4K (Sony/Samsung sensor)',
            recording: 'Onboard SD',
            flightTime: '10–12 min',
            control: 'FPV + Assisted',
            ai: 'Basic subject detection',
            connectivity: 'ELRS'
        }
    },
    {
        id: 'v1',
        name: 'VIU ADVIK V1',
        tagline: 'Professional FPV-Plus',
        description: 'Core consumer product. Bridges hobby to professional. DJI Mini / Air experience, Made in India.',
        price: '₹45,000 – ₹55,000',
        image: '/assets/v1/product.png',
        visualIdentity: 'Calm. Professional. Trustable.',
        isEnterprise: false,
        category: 'consumer',
        rating: 4.9,
        reviews: 856,
        gallery: [
            '/assets/v1/product.png',
            '/assets/v1/detail_arm.png',
            '/assets/v1/product.png',
            '/assets/v1/detail_gimbal.png'
        ],
        features: [
            'Foldable arms, balanced X-layout',
            'Clean, minimal industrial design',
            'No aggressive FPV styling',
            'Neutral matte grey / graphite color'
        ],
        specs: {
            weight: '< 250 g',
            camera: 'True 4K, high dynamic range',
            recording: '720p / 1080p live preview',
            stabilization: 'EIS / lightweight gimbal',
            flightTime: '18–22 min',
            ai: 'Tracking, detection, distance estimation',
            obstacleAwareness: 'Forward + lateral (V1)',
            control: 'Single hybrid controller'
        }
    },
    {
        id: 'v1-e',
        name: 'VIU ADVIK V1-E',
        tagline: 'Enterprise AI Drone',
        description: 'Enterprise-grade intelligence drone. Wildlife, survey, monitoring. Competes with DJI Inspire / Enterprise class.',
        price: '₹1.2L – ₹2.5L',
        image: '/assets/v1-e/product.png',
        visualIdentity: 'Powerful. Intelligent. Mission-ready.',
        isEnterprise: true,
        category: 'enterprise',
        rating: 5.0,
        reviews: 42,
        gallery: [
            '/assets/v1-e/product.png',
            '/assets/v1-e/detail_mount.png',
            '/assets/v1-e/product.png',
            '/assets/v1-e/detail_thermal.png'
        ],
        features: [
            'Non-foldable, rigid frame',
            'Wide motor stance',
            'Exposed mechanical strength',
            'Carbon + industrial polymer body'
        ],
        specs: {
            weight: '900 g – 1.5 kg',
            camera: '4K / 6K, interchangeable',
            sensors: 'Vision + depth + ToF',
            ai: 'Wildlife, human, object intelligence',
            obstacleAwareness: 'Full 360°',
            altitudeControl: 'Terrain-adaptive',
            flightTime: '30+ min',
            payload: 'Modular (thermal, LiDAR ready)'
        }
    },
    {
        id: 'atlas',
        name: 'VIU ADVIK ATLAS',
        tagline: 'Heavy-Duty Industrial',
        description: 'Infrastructure, mapping, utilities. Data-first drone, not cinematic.',
        price: '₹4L – ₹8L',
        image: '/assets/atlas/product.png',
        visualIdentity: 'Built to work, not to impress.',
        isEnterprise: true,
        category: 'enterprise',
        rating: 5.0,
        reviews: 18,
        gallery: [
            '/assets/atlas/product.png',
            '/assets/atlas/detail_payload.png',
            '/assets/atlas/product.png',
            '/assets/atlas/detail_lidar.png'
        ],
        features: [
            'Large frame',
            'Functional, no aesthetics focus',
            'Strong landing gear',
            'Tool-like appearance'
        ],
        specs: {
            payload: '2–5 kg',
            sensors: 'LiDAR, multispectral, thermal',
            ai: 'Mapping, inspection, anomaly detection',
            flightTime: '35–45 min',
            gnss: 'RTK / PPK',
            control: 'Ground station + enterprise UI'
        }
    }
];
