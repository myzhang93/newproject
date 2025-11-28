import Link from 'next/link';

interface Product {
  name: string;
  hasVideo?: boolean;
}

interface ProductCategory {
  name: string;
  count: number;
  products: Product[];
}

const productData: ProductCategory[] = [
  {
    name: 'Core Drill Rig',
    count: 79,
    products: [
      { name: 'Compact Structure Core Drill Rig Mining' },
      { name: 'Remote Control with Automatic Wire Rope', hasVideo: true },
      { name: 'NQ 1650m Innovative CR15 Full Hydraulic', hasVideo: true },
      { name: 'Exploration Mining Drilling Surface Core', hasVideo: true },
    ],
  },
  {
    name: 'Diamond Core Bit',
    count: 154,
    products: [
      { name: 'Medium To Hard Formation Impregnated' },
      { name: 'MNLC Surface - Set Diamond Core Bits For' },
      { name: 'Face Discharge Step Natural Diamond Core Bit' },
      { name: 'PCD NQ HQ PQ Polycrystalline Compact' },
    ],
  },
  {
    name: 'Reaming Shells',
    count: 99,
    products: [
      { name: 'Reaming Shells PCD bq nq hq pq Reamer For' },
      { name: 'Synthetic Diamond Reaming Shells PQ With' },
      { name: 'Core Drilling Tools / Diamond Reaming Shells' },
      { name: 'Diamond Drilling Tools HQ Diamond Reaming' },
    ],
  },
  {
    name: 'Wireline Core Barrel',
    count: 124,
    products: [
      { name: '5ft / 10ft Diamond Double Tube Wireline Core Barrel' },
      { name: 'BWL NWL HWL PWL Double Tube Wireline' },
      { name: 'Wireline Fishing Tools Ezy Lock Overshot' },
      { name: 'Plastic Core Box Core Tray For Core Sample' },
    ],
  },
  {
    name: 'Wireline Drill Rod',
    count: 108,
    products: [
      { name: '89mm HWL Wireline Core Drill Rod Pipe With' },
      { name: '3m 1.5m Wireline Drill Rod B N H P Heat' },
      { name: 'HC (HWL) Drill Rod Φ 88.9 X77.8X 5.5 mm' },
      { name: 'BW NW HW HWT PW 1.5m / 3m Wireline Drill' },
    ],
  },
  {
    name: 'Horizontal Directional Drilling Rigs',
    count: 44,
    products: [
      { name: '400 KN 14000NM Horizontal Directional' },
      { name: '32 Tons 12000NM Horizontal Directional' },
      { name: 'THD-280 Horizontal Directional Drilling Rig for' },
      { name: 'High Torque Compact HDD Rig For Efficient' },
    ],
  },
  {
    name: 'Water Well Drilling Rig',
    count: 13,
    products: [
      { name: 'Lightweight 200m 220mm Trailer Mounted Water', hasVideo: true },
      { name: 'DTH Air & MUD Drilling 200m Heavy Duty 4' },
      { name: '300m Crawler Chassis Or Truck Chassis Water Well' },
      { name: '600m 650mm Truck Mounted Water Well' },
    ],
  },
  {
    name: 'CBM Drilling Rig',
    count: 9,
    products: [
      { name: 'Truck Mounted MD - 750 CBM Drilling Rig / Core' },
      { name: 'Top Drive Rig Rotary-drilling with reverse' },
      { name: 'Rotary CBM Drilling Rig' },
      { name: 'Trailer Mounted CBM Drilling Rig' },
    ],
  },
  {
    name: 'HDD Drilling Tools',
    count: 31,
    products: [
      { name: '73mm / 80mm Forged One Piece HDD Drill Pipe' },
      { name: 'Horizontal Directional HDD Drilling Tools' },
      { name: 'Transmitter Housings HDD Drilling Tools For' },
      { name: 'Hydraulic Directional Drilling Rig HDD Rock' },
    ],
  },
  {
    name: 'Tungsten Carbide Inserts',
    count: 6,
    products: [
      { name: 'Tungsten Carbide Insert Products Tungsten' },
      { name: 'Tungsten carbide drill bit Carbide Button Bits' },
      { name: 'Tungsten carbide inserts Carbide Cutting Tips' },
      { name: 'Tungsten carbide inserts Saw Blade' },
    ],
  },
  {
    name: 'Drilling Mud Pumps',
    count: 11,
    products: [
      { name: 'High Efficiency BW250 250L Output 6MPa Min' },
      { name: 'Horizontal Double Cylinder BW850/5 Mud' },
      { name: 'BW500 Horizontal Three Cylinder Mud Pump For' },
      { name: 'BW-160/10 Mud Pump 1400*850*950 horizontal,' },
    ],
  },
  {
    name: 'Top Drive Oil Rig',
    count: 4,
    products: [
      { name: 'TDC-80 Top Drive crawler-type coalbed' },
      { name: '3700m Top Drive Drilling Rig For Oil Gas' },
      { name: '330hp Hydraulic Multifunction 600mm Top' },
      { name: 'Hydraulic Impact Top Drive Oil Rig Anchor' },
    ],
  },
  {
    name: 'Cone Penetration Test Apparatus',
    count: 8,
    products: [
      { name: 'Hydraulic Quick Coupling Cone Penetration Test' },
      { name: 'Heavy Duty CPT Crawler Cone Penetration' },
      { name: 'Rotary CPT Crawler Cone Penetration Test' },
      { name: 'Percussion Hammer CPT Crawler Full Hydraulic' },
    ],
  },
  {
    name: 'Underground Drill Rig',
    count: 8,
    products: [
      { name: '95-3 HQ 500m 75KW Motor Power Hydraulic' },
      { name: 'Z90-3 HQ 300m Underground Drill Rig' },
      { name: 'NQ 600m Full Hydraulic Geological Underground' },
      { name: 'NQ 300m Full Hydraulic Underground Core Mine' },
    ],
  },
  {
    name: 'Plastic Pipe Welding Machine',
    count: 36,
    products: [
      { name: 'Bellow Welding Machine for Pipe maximum to' },
      { name: 'Multi Angle Pipe HDPE Fitting Butt Fusion' },
      { name: '600MM Butt Fusion Welding Corrugated Pipe' },
      { name: 'Thermoplastic Welding Fusion Equipment' },
    ],
  },
  {
    name: 'Solar Photovoltaic Products',
    count: 6,
    products: [
      { name: 'Off Grid Customized PV Module Solar Panels' },
      { name: 'Solar Charge PWM MPPT Controller With' },
      { name: 'Off Grid Photovoltaic Household Solar System' },
      { name: 'Modified Power Sine Inverter 3000W' },
    ],
  },
  {
    name: 'Rotary Air Blowers',
    count: 5,
    products: [
      { name: 'Low Noise Compact Structure SH005 Air Root' },
      { name: 'Low Energy Consumption Hc Series Hc 251s Rotary' },
      { name: 'Ul Listed 1/2-4" Reduced Wall Aluminum Flexible' },
      { name: 'High Pressure 220V Roots Air Blower Three' },
    ],
  },
];

export default function ProductList() {
  return (
    <div className="flex-1 py-5 pl-4">
      {productData.map((category) => (
        <div key={category.name} className="mb-6">
          <h2 className="text-xl font-bold mb-3 text-gray-800">
            {category.name} ({category.count})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {category.products.map((product, index) => {
              // Generate product URL from category and product name
              // Special cases for Diamond Core Bit category
              let productSlug;
              if (category.name === 'Diamond Core Bit' && index === 0) {
                productSlug = 'diamond-core-bit-medium-to-hard';
              } else if (category.name === 'Diamond Core Bit' && index === 1) {
                productSlug = 'diamond-core-bit-mnlc-surface-set';
              } else {
                const categorySlug = category.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
                const productNameSlug = product.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '').substring(0, 50);
                productSlug = `${categorySlug}-${productNameSlug}`;
              }
              const productUrl = `/product/${productSlug}`;
              
              const productCard = (
                <>
                  <div className="relative bg-white h-44 flex items-center justify-center">
                    {/* Logo in top-left */}
                    <div className="absolute top-2 left-2 z-10">
                      <div className="w-7 h-7 rounded-full border-2 border-red-600 flex items-center justify-center bg-white shadow-sm">
                        <span className="text-red-600 font-bold text-[10px] leading-none">S</span>
                        <span className="text-black font-bold text-[10px] leading-none -ml-0.5">C</span>
                      </div>
                    </div>

                    {/* Red Triangle Tag in top-right */}
                    <div className="absolute top-0 right-0 z-10">
                      <div className="w-0 h-0 border-l-[24px] border-l-transparent border-t-[24px] border-t-red-600"></div>
                    </div>

                    {/* VIDEO Tag */}
                    {product.hasVideo && (
                      <div className="absolute top-2 left-11 bg-red-600 text-white px-2 py-0.5 text-[10px] font-bold rounded z-20">
                        VIDEO
                      </div>
                    )}

                    {/* Placeholder for product image */}
                    <div className="w-full h-full flex items-center justify-center bg-gray-50">
                      <span className="text-gray-300 text-xs">Product Image</span>
                    </div>
                  </div>
                  
                  {/* Icons below image */}
                  <div className="flex items-center justify-center space-x-2 py-2 bg-gray-50">
                    <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-white text-[10px]">
                      🌐
                    </div>
                    <div className="w-5 h-5 rounded-full bg-gray-600 flex items-center justify-center text-white text-[10px]">
                      ⚙
                    </div>
                    <div className="px-2 py-0.5 bg-blue-700 text-white text-[10px] font-bold rounded">
                      CE
                    </div>
                  </div>

                  {/* Product name */}
                  <div className="p-3 bg-white">
                    <h3 className="text-sm text-gray-700 line-clamp-2 leading-tight">{product.name}</h3>
                  </div>
                </>
              );
              
              return (
                <Link 
                  key={index} 
                  href={productUrl}
                  className="bg-white border border-gray-200 rounded overflow-hidden hover:shadow-lg transition-all cursor-pointer block"
                >
                  {productCard}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
