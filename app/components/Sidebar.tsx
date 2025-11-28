'use client';

import { useState } from 'react';

interface ProductCategory {
  name: string;
  count: number;
}

const categories: ProductCategory[] = [
  { name: 'Core Drill Rig', count: 79 },
  { name: 'Diamond Core Bit', count: 154 },
  { name: 'Reaming Shells', count: 99 },
  { name: 'Wireline Core Barrel', count: 124 },
  { name: 'Wireline Drill Rod', count: 108 },
  { name: 'Horizontal Directional Drilling Rigs', count: 44 },
  { name: 'Water Well Drilling Rig', count: 13 },
  { name: 'CBM Drilling Rig', count: 9 },
  { name: 'HDD Drilling Tools', count: 31 },
  { name: 'Tungsten Carbide Inserts', count: 6 },
  { name: 'Drilling Mud Pumps', count: 11 },
  { name: 'Top Drive Oil Rig', count: 4 },
  { name: 'Cone Penetration Test Apparatus', count: 8 },
  { name: 'Underground Drill Rig', count: 8 },
  { name: 'Plastic Pipe Welding Machine', count: 36 },
  { name: 'Solar Photovoltaic Products', count: 6 },
  { name: 'Rotary Air Blowers', count: 5 },
];

export default function Sidebar() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <aside className="hidden lg:block w-56 bg-white border-r border-gray-200 p-3 overflow-y-auto flex-shrink-0" style={{ height: 'calc(100vh - 100px)' }}>
      {/* Breadcrumb */}
      <div className="mb-4">
        <p className="text-xs text-gray-500">Home &gt; Products</p>
      </div>

      {/* Product Categories */}
      <div>
        <h3 className="font-bold text-base mb-3 text-red-600">All Products</h3>
        <ul className="space-y-0">
          {categories.map((category) => (
            <li key={category.name}>
              <button
                onClick={() => setSelectedCategory(category.name)}
                className={`w-full text-left px-2 py-2 text-sm hover:bg-red-50 hover:text-red-600 transition ${
                  selectedCategory === category.name ? 'bg-red-50 text-red-600 font-medium' : 'text-gray-600'
                }`}
              >
                {category.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
