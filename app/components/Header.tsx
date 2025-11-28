'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();
  const isNewsPage = pathname?.startsWith('/news');
  const isHomePage = pathname === '/';

  return (
    <>
      {/* Top Bar - Dark Gray */}
      <div className="bg-gray-800 text-white text-sm">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="flex items-center justify-between py-2">
            <span>Sales & Support: 86-18051930311</span>
            <div className="flex items-center space-x-4">
              <button className="hover:text-red-400 transition">Chat Now</button>
              <div className="relative">
                <select className="bg-gray-700 text-white px-2 py-1 rounded text-xs border border-gray-600 cursor-pointer">
                  <option>English</option>
                  <option>中文</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar - White */}
      <header className="bg-white shadow-md sticky top-0 z-40 border-b border-gray-200">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="flex items-center justify-between py-3">
            {/* Logo */}
            <div className="flex items-center flex-shrink-0">
              <Link href="/" className="flex items-center">
                <div className="relative mr-2">
                  {/* Circular Logo with S and C */}
                  <div className="w-12 h-12 rounded-full border-4 border-red-600 flex items-center justify-center bg-white relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-red-600 font-bold text-lg">S</span>
                      <span className="text-black font-bold text-lg -ml-2">C</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-baseline">
                  <span className="text-gray-500 text-sm mr-1">.COM</span>
                  <span className="text-red-600 text-2xl font-bold">SINOCOREDRILL</span>
                </div>
              </Link>
            </div>

            {/* Navigation */}
            <nav className="hidden lg:flex items-center space-x-1 flex-1 justify-center">
              <Link href="/" className={`px-3 py-1 hover:bg-gray-100 rounded transition text-sm ${pathname === '/' ? 'bg-yellow-400 text-black font-medium' : 'text-gray-700'}`}>
                Home
              </Link>
              <Link href="/" className={`px-3 py-1 rounded transition text-sm font-medium ${isHomePage ? 'bg-yellow-400 text-black hover:bg-yellow-500' : 'hover:bg-gray-100 text-gray-700'}`}>
                Products
              </Link>
              <Link href="/videos" className="px-3 py-1 hover:bg-gray-100 rounded transition text-sm text-gray-700">
                Videos
              </Link>
              <Link href="/about" className="px-3 py-1 hover:bg-gray-100 rounded transition text-sm text-gray-700">
                About Us
              </Link>
              <Link href="/factory" className="px-3 py-1 hover:bg-gray-100 rounded transition text-sm text-gray-700">
                Factory Tour
              </Link>
              <Link href="/quality" className="px-3 py-1 hover:bg-gray-100 rounded transition text-sm text-gray-700">
                Quality Control
              </Link>
              <Link href="/contact" className="px-3 py-1 hover:bg-gray-100 rounded transition text-sm text-gray-700">
                Contact Us
              </Link>
              <Link href="/news" className={`px-3 py-1 rounded transition text-sm font-medium ${isNewsPage ? 'bg-yellow-400 text-black hover:bg-yellow-500' : 'hover:bg-gray-100 text-gray-700'}`}>
                News
              </Link>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
