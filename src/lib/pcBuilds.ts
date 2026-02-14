export interface PCBuild {
    id: string;
    name: string;
    description: string;
    budget: number;
    totalPrice: number;
    cpu: string;
    gpu: string;
    ram: string;
    storage: string;
    motherboard: string;
    psu: string;
    case: string;
    cooling: string;
    imageType: 'budget' | 'mid-rgb' | 'white-build' | 'hyper-beast' | 'workstation'; // To map to generated images
    visualParams: {
        caseColor: string; // hex
        rgbColor: string; // hex
        fanCount: number;
    };
}

export const pcBuilds: PCBuild[] = [
    // --- BUDGET TIER ($300 - $800) ---
    {
        id: "budget-1",
        name: "Entry Level Office",
        description: "Perfect for office work, browsing, and media consumption.",
        budget: 400,
        totalPrice: 385,
        cpu: "Intel Core i3-12100",
        gpu: "Intel UHD Graphics 730",
        ram: "8GB DDR4-3200",
        storage: "500GB NVMe SSD",
        motherboard: "H610M Micro-ATX",
        psu: "450W Bronze",
        case: "Generic Mini Tower",
        cooling: "Stock Cooler",
        imageType: "budget",
        visualParams: { caseColor: "#1a1a1a", rgbColor: "#ffffff", fanCount: 1 }
    },
    {
        id: "budget-2",
        name: "Console Killer Starter",
        description: "Entry-level gaming for eSports titles like CS:GO and Valorant.",
        budget: 600,
        totalPrice: 590,
        cpu: "AMD Ryzen 5 5600G",
        gpu: "Radeon Vega 7 (Integrated)",
        ram: "16GB DDR4-3200",
        storage: "500GB NVMe SSD",
        motherboard: "B550M Micro-ATX",
        psu: "500W Bronze",
        case: "DeepCool Matrexx 30",
        cooling: "Stock Cooler",
        imageType: "budget",
        visualParams: { caseColor: "#1a1a1a", rgbColor: "#ff0000", fanCount: 2 }
    },
    {
        id: "budget-3",
        name: "Budget Gamer X",
        description: "Dedicated graphics for 1080p gaming on a budget.",
        budget: 800,
        totalPrice: 780,
        cpu: "Intel Core i3-13100F",
        gpu: "AMD Radeon RX 6600",
        ram: "16GB DDR4-3200",
        storage: "1TB NVMe SSD",
        motherboard: "B660M",
        psu: "550W Bronze",
        case: "Montech X3 Mesh",
        cooling: "Stock Cooler",
        imageType: "mid-rgb",
        visualParams: { caseColor: "#000000", rgbColor: "#00ff00", fanCount: 3 }
    },

    // --- MID-RANGE ($800 - $1500) ---
    {
        id: "mid-1",
        name: "1080p Ultra Crusher",
        description: "Max settings in almost any game at 1080p.",
        budget: 1000,
        totalPrice: 950,
        cpu: "AMD Ryzen 5 7600",
        gpu: "NVIDIA GeForce RTX 4060",
        ram: "32GB DDR5-6000",
        storage: "1TB Gen4 NVMe",
        motherboard: "B650 WiFi",
        psu: "650W Gold",
        case: "Corsair 4000D Airflow",
        cooling: "DeepCool AK400",
        imageType: "mid-rgb",
        visualParams: { caseColor: "#1a1a1a", rgbColor: "#00ffff", fanCount: 3 }
    },
    {
        id: "mid-2",
        name: "Streamer Starter",
        description: "Great for gaming and streaming simultaneously.",
        budget: 1200,
        totalPrice: 1180,
        cpu: "Intel Core i5-13500",
        gpu: "NVIDIA GeForce RTX 4060 Ti",
        ram: "32GB DDR5-6000",
        storage: "2TB NVMe SSD",
        motherboard: "B760",
        psu: "750W Gold",
        case: "NZXT H5 Flow",
        cooling: "Thermalright Peerless Assassin",
        imageType: "white-build",
        visualParams: { caseColor: "#ffffff", rgbColor: "#ff00ff", fanCount: 4 }
    },
    {
        id: "mid-3",
        name: "1440p Entry",
        description: "Solid performance for 1440p gaming.",
        budget: 1400,
        totalPrice: 1390,
        cpu: "AMD Ryzen 5 7600X",
        gpu: "AMD Radeon RX 7800 XT",
        ram: "32GB DDR5-6000",
        storage: "2TB Gen4 NVMe",
        motherboard: "B650 Tomahawk",
        psu: "750W Gold",
        case: "Lian Li Lancool 216",
        cooling: "DeepCool AK620",
        imageType: "mid-rgb",
        visualParams: { caseColor: "#000000", rgbColor: "#ffaa00", fanCount: 3 }
    },

    // --- HIGH-END ($1500 - $2500) ---
    {
        id: "high-1",
        name: "1440p Pro Gamer",
        description: "High refresh rate 1440p gaming machine.",
        budget: 1600,
        totalPrice: 1580,
        cpu: "Intel Core i5-13600K",
        gpu: "NVIDIA GeForce RTX 4070 Super",
        ram: "32GB DDR5-6000",
        storage: "2TB Gen4 NVMe",
        motherboard: "Z790 Pro",
        psu: "850W Gold",
        case: "Hyte Y60",
        cooling: "360mm AIO Liquid",
        imageType: "mid-rgb",
        visualParams: { caseColor: "#1a1a1a", rgbColor: "#0000ff", fanCount: 6 }
    },
    {
        id: "high-2",
        name: "The White Knight",
        description: "All-white aesthetic build with powerful performance.",
        budget: 1800,
        totalPrice: 1790,
        cpu: "AMD Ryzen 7 7800X3D",
        gpu: "NVIDIA GeForce RTX 4070 Ti Super (White)",
        ram: "32GB DDR5-6000 White",
        storage: "2TB Gen4 NVMe",
        motherboard: "B650-A Rog Strix",
        psu: "850W Gold White",
        case: "NZXT H6 Flow RGB White",
        cooling: "NZXT Kraken 360 RGB White",
        imageType: "white-build",
        visualParams: { caseColor: "#ffffff", rgbColor: "#00ffff", fanCount: 6 }
    },
    {
        id: "high-3",
        name: "4K Gateway",
        description: "Capable of 4K gaming at respectable framerates.",
        budget: 2200,
        totalPrice: 2150,
        cpu: "Intel Core i7-14700K",
        gpu: "NVIDIA GeForce RTX 4080 Super",
        ram: "32GB DDR5-6400",
        storage: "2TB Gen4 NVMe",
        motherboard: "Z790 Aorus Elite",
        psu: "850W Gold ATX 3.0",
        case: "Lian Li O11 Dynamic Evo",
        cooling: "360mm AIO Liquid",
        imageType: "hyper-beast",
        visualParams: { caseColor: "#000000", rgbColor: "#ff00aa", fanCount: 9 }
    },

    // --- ENTHUSIAST ($2500 - $5000) ---
    {
        id: "ultra-1",
        name: "The Beast",
        description: "Uncompromised 4K gaming performance.",
        budget: 3000,
        totalPrice: 2950,
        cpu: "AMD Ryzen 7 7800X3D",
        gpu: "NVIDIA GeForce RTX 4090",
        ram: "64GB DDR5-6000",
        storage: "4TB Gen4 NVMe",
        motherboard: "X670E Hero",
        psu: "1000W Platinum",
        case: "Fractal Torrent",
        cooling: "Noctua NH-D15",
        imageType: "hyper-beast",
        visualParams: { caseColor: "#1a1a1a", rgbColor: "#aa00ff", fanCount: 4 }
    },
    {
        id: "ultra-2",
        name: "Creator's Dream",
        description: "Massive RAM and storage for video editing and 3D rendering.",
        budget: 4000,
        totalPrice: 3950,
        cpu: "Intel Core i9-14900K",
        gpu: "NVIDIA GeForce RTX 4090",
        ram: "128GB DDR5-5600",
        storage: "8TB NVMe (2x4TB)",
        motherboard: "Z790 ProArt",
        psu: "1200W Platinum",
        case: "Phanteks NV7",
        cooling: "420mm AIO Liquid",
        imageType: "workstation",
        visualParams: { caseColor: "#000000", rgbColor: "#ffaa00", fanCount: 12 }
    },

    // --- FILLER BUILDS TO REACH 30+ ---
    {
        id: "fill-1", name: "Family Media Center", description: "Compact and quiet for living room use.", budget: 350, totalPrice: 340, cpu: "Athlon 3000G", gpu: "Integrated", ram: "8GB", storage: "256GB SSD", motherboard: "A320M", psu: "400W", case: "Slim", cooling: "Stock", imageType: "budget", visualParams: { caseColor: "#333", rgbColor: "#fff", fanCount: 0 }
    },
    {
        id: "fill-2", name: "Student Laptop Killer", description: "Better performance than laptops at this price.", budget: 500, totalPrice: 490, cpu: "Ryzen 5 4600G", gpu: "Integrated", ram: "16GB", storage: "500GB SSD", motherboard: "A520M", psu: "500W", case: "Mini Tower", cooling: "Stock", imageType: "budget", visualParams: { caseColor: "#111", rgbColor: "#555", fanCount: 1 }
    },
    {
        id: "fill-3", name: "eSports Budget", description: "High FPS in competitive games.", budget: 700, totalPrice: 690, cpu: "i3-12100F", gpu: "GTX 1650", ram: "16GB", storage: "500GB", motherboard: "H610", psu: "500W", case: "RGB Mini", cooling: "Stock", imageType: "mid-rgb", visualParams: { caseColor: "#000", rgbColor: "#f00", fanCount: 2 }
    },
    {
        id: "fill-4", name: "Silent Work", description: "Dead silent operation for focused work.", budget: 900, totalPrice: 880, cpu: "i5-13400", gpu: "RTX 3050", ram: "32GB", storage: "1TB", motherboard: "B760", psu: "600W", case: "Fractal Pop Silent", cooling: "Air", imageType: "workstation", visualParams: { caseColor: "#222", rgbColor: "#fff", fanCount: 2 }
    },
    {
        id: "fill-5", name: "AMD Value King", description: "Best price to performance ratio.", budget: 1100, totalPrice: 1080, cpu: "Ryzen 5 5600", gpu: "RX 6700 XT", ram: "32GB", storage: "1TB", motherboard: "B550", psu: "650W", case: "Matrexx 55", cooling: "Air", imageType: "mid-rgb", visualParams: { caseColor: "#000", rgbColor: "#f00", fanCount: 3 }
    },
    {
        id: "fill-6", name: "RGB Overload", description: "Maximum RGB for maximum FPS.", budget: 1300, totalPrice: 1290, cpu: "i5-13400F", gpu: "RTX 4060 Ti", ram: "16GB RGB", storage: "1TB", motherboard: "B760 RGB", psu: "700W", case: "Cooler Master MB520", cooling: "240mm AIO", imageType: "mid-rgb", visualParams: { caseColor: "#000", rgbColor: "#0f0", fanCount: 6 }
    },
    {
        id: "fill-7", name: "Minimalist Black", description: "Stealthy look with serious power.", budget: 1700, totalPrice: 1680, cpu: "Ryzen 7 7700X", gpu: "RX 7900 XT", ram: "32GB", storage: "2TB", motherboard: "B650", psu: "850W", case: "NZXT H7 Flow Black", cooling: "Air Black", imageType: "workstation", visualParams: { caseColor: "#111", rgbColor: "#fff", fanCount: 3 }
    },
    {
        id: "fill-8", name: "Snow White Mid", description: "Clean white aesthetic.", budget: 1500, totalPrice: 1480, cpu: "i5-13600K", gpu: "RTX 4070", ram: "32GB White", storage: "1TB", motherboard: "Z790 White", psu: "750W White", case: "Lian Li 205 Mesh White", cooling: "Air White", imageType: "white-build", visualParams: { caseColor: "#fff", rgbColor: "#0ff", fanCount: 4 }
    },
    {
        id: "fill-9", name: "Future Proof", description: "Ready for upgrades for years to come.", budget: 2500, totalPrice: 2450, cpu: "i7-14700K", gpu: "RTX 4080", ram: "32GB", storage: "2TB", motherboard: "Z790", psu: "850W", case: "Hyte Y40", cooling: "240mm AIO", imageType: "hyper-beast", visualParams: { caseColor: "#333", rgbColor: "#f0f", fanCount: 5 }
    },
    {
        id: "fill-10", name: "Compact Power", description: "Small form factor, big performance.", budget: 2000, totalPrice: 1980, cpu: "Ryzen 7 7800X3D", gpu: "RTX 4070 Ti", ram: "32GB", storage: "2TB", motherboard: "B650 ITX", psu: "750W SFX", case: "NR200P", cooling: "240mm AIO", imageType: "mid-rgb", visualParams: { caseColor: "#222", rgbColor: "#00f", fanCount: 2 }
    },
    {
        id: "fill-11", name: "Streaming Pro", description: "Dedicated encoding power.", budget: 2800, totalPrice: 2750, cpu: "i9-13900K", gpu: "RTX 4080", ram: "64GB", storage: "4TB", motherboard: "Z790", psu: "1000W", case: "O11 Dyn", cooling: "360 AIO", imageType: "hyper-beast", visualParams: { caseColor: "#000", rgbColor: "#a0f", fanCount: 9 }
    },
    {
        id: "fill-12", name: "Architect", description: "For professional rendering and CAD.", budget: 3200, totalPrice: 3150, cpu: "Threadripper", gpu: "Pro W6800", ram: "64GB ECC", storage: "4TB", motherboard: "TRX40", psu: "1200W", case: "Full Tower", cooling: "Custom Loop", imageType: "workstation", visualParams: { caseColor: "#333", rgbColor: "#fff", fanCount: 6 }
    },
    {
        id: "fill-13", name: "Team Red Ultimate", description: "The best AMD has to offer.", budget: 2400, totalPrice: 2380, cpu: "Ryzen 9 7900X", gpu: "RX 7900 XTX", ram: "32GB", storage: "2TB", motherboard: "X670", psu: "850W", case: "H7 Flow", cooling: "360 AIO", imageType: "mid-rgb", visualParams: { caseColor: "#111", rgbColor: "#f00", fanCount: 6 }
    },
    {
        id: "fill-14", name: "Blue Horizon", description: "Cool blue aesthetics.", budget: 1900, totalPrice: 1880, cpu: "i7-13700K", gpu: "RTX 4070 Ti", ram: "32GB", storage: "2TB", motherboard: "Z790", psu: "850W", case: "Corsair 5000D", cooling: "360 AIO", imageType: "mid-rgb", visualParams: { caseColor: "#111", rgbColor: "#00f", fanCount: 7 }
    },
    {
        id: "fill-15", name: "Green Machine", description: "Eco-friendly power.", budget: 2100, totalPrice: 2050, cpu: "i7-14700", gpu: "RTX 4070 Super", ram: "32GB", storage: "2TB", motherboard: "B760", psu: "850W", case: "Fractal North", cooling: "Air", imageType: "workstation", visualParams: { caseColor: "#332", rgbColor: "#0f0", fanCount: 4 }
    },
    {
        id: "fill-16", name: "Pink Station", description: "Bold and beautiful.", budget: 1600, totalPrice: 1580, cpu: "i5-13600K", gpu: "RTX 4070", ram: "32GB", storage: "1TB", motherboard: "Z690", psu: "750W", case: "Pink ATX", cooling: "Pink AIO", imageType: "white-build", visualParams: { caseColor: "#ffc0cb", rgbColor: "#fff", fanCount: 5 }
    },
    {
        id: "fill-17", name: "Budget King 2", description: "Unbeatable value.", budget: 650, totalPrice: 640, cpu: "Ryzen 5 5500", gpu: "RX 6600", ram: "16GB", storage: "500GB", motherboard: "B450", psu: "550W", case: "Matrexx 40", cooling: "Stock", imageType: "budget", visualParams: { caseColor: "#222", rgbColor: "#fff", fanCount: 2 }
    },
    {
        id: "fill-18", name: "Office Pro", description: "Reliable office workhorse.", budget: 550, totalPrice: 540, cpu: "i3-13100", gpu: "Included", ram: "16GB", storage: "500GB", motherboard: "H610", psu: "400W", case: "SFF", cooling: "Stock", imageType: "budget", visualParams: { caseColor: "#555", rgbColor: "#fff", fanCount: 1 }
    },
    {
        id: "fill-19", name: "Developer Special", description: "Compiles code in seconds.", budget: 1300, totalPrice: 1250, cpu: "i7-12700K", gpu: "RTX 3060", ram: "64GB", storage: "2TB", motherboard: "Z690", psu: "750W", case: "Quiet Case", cooling: "Air", imageType: "workstation", visualParams: { caseColor: "#111", rgbColor: "#fff", fanCount: 3 }
    },
    {
        id: "fill-20", name: "APU Beast", description: "Great performance without a discrete GPU.", budget: 450, totalPrice: 440, cpu: "Ryzen 5 5600G", gpu: "Vega 7", ram: "16GB", storage: "500GB", motherboard: "B450", psu: "450W", case: "Mini", cooling: "Stock", imageType: "budget", visualParams: { caseColor: "#222", rgbColor: "#f00", fanCount: 1 }
    }
];

