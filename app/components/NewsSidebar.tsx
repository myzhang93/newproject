'use client';

import { useState } from 'react';
import Link from 'next/link';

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

export default function NewsSidebar() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <aside className="hidden lg:block w-56 bg-white border-r border-gray-200 p-3 overflow-y-auto flex-shrink-0" style={{ height: 'calc(100vh - 100px)' }}>
      {/* Breadcrumb */}
      <div className="mb-4">
        <p className="text-xs text-gray-500">Home &gt; News</p>
      </div>

      {/* Product Categories */}
      <div className="mb-6">
        <h3 className="font-bold text-base mb-3 text-red-600">All Products</h3>
        <ul className="space-y-0">
          {categories.map((category) => (
            <li key={category.name}>
              <Link
                href="/"
                className={`w-full text-left px-2 py-2 text-sm hover:bg-red-50 hover:text-red-600 transition block ${
                  selectedCategory === category.name ? 'bg-red-50 text-red-600 font-medium' : 'text-gray-600'
                }`}
                onClick={() => setSelectedCategory(category.name)}
              >
                {category.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Certification */}
      <div className="mb-6">
        <h3 className="font-bold text-base mb-3 text-gray-800">Certification</h3>
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-gray-200 h-24 rounded flex items-center justify-center text-gray-400 text-xs">
            Certificate 1
          </div>
          <div className="bg-gray-200 h-24 rounded flex items-center justify-center text-gray-400 text-xs">
            Certificate 2
          </div>
        </div>
      </div>

      {/* Customer Reviews */}
      <div className="mb-6">
        <h3 className="font-bold text-base mb-3 text-gray-800">Customer Reviews</h3>
        <div className="space-y-4 text-sm">
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-gray-700 italic text-xs">
              "Absolutely outstanding product! The quality exceeds all expectations—every detail is meticulously crafted, and the performance is flawless. It's clear that the team put thought into both design and durability. Shipping was faster than anticipated, and customer service was responsive and professional."
            </p>
            <p className="text-gray-600 mt-2 text-xs">—Mr.D</p>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-gray-700 italic text-xs">
              "Wish You All a good Health, Happiness & Lots of Success; Hope we make-up for all the unexpected past year! THANK YOU for your help & effort dear."
            </p>
            <p className="text-gray-600 mt-2 text-xs">—Mr.H</p>
          </div>
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-gray-700 italic text-xs">
              "SINOCOREDRILL—The best and Specialized 'one-stop selection sourcing platform' for Drilling Exploration Equipments."
            </p>
            <p className="text-gray-600 mt-2 text-xs">—Iwan</p>
          </div>
        </div>
      </div>

      {/* Online Chat */}
      <div className="mb-6">
        <h3 className="font-bold text-base mb-3 text-gray-800">I'm Online Chat Now</h3>
        <div className="flex space-x-2 mb-3">
          <button className="bg-gray-200 hover:bg-gray-300 p-2 rounded text-lg" title="Email">📧</button>
          <button className="bg-gray-200 hover:bg-gray-300 p-2 rounded text-lg" title="WhatsApp">💬</button>
          <button className="bg-gray-200 hover:bg-gray-300 p-2 rounded text-lg" title="WeChat">💚</button>
          <button className="bg-gray-200 hover:bg-gray-300 p-2 rounded text-lg" title="Skype">📞</button>
        </div>
        <button className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded font-semibold transition text-sm">
          Chat Now
        </button>
      </div>
    </aside>
  );
}

