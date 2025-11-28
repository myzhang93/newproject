import Link from 'next/link';

export default function Footer() {
  return (
    <>
      <footer className="bg-red-900 text-white mt-auto">
        <div className="max-w-[1400px] mx-auto px-8 py-6">
          <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start space-y-4 lg:space-y-0 lg:space-x-4">
            {/* Left - Connect Online */}
            <div className="flex items-center space-x-3">
              <span className="text-sm">Connect online</span>
              <button className="bg-white bg-opacity-20 hover:bg-opacity-30 p-2 rounded w-8 h-8 flex items-center justify-center">
                <span className="text-xs font-bold">in</span>
              </button>
              <button className="bg-white bg-opacity-20 hover:bg-opacity-30 p-2 rounded w-8 h-8 flex items-center justify-center">
                <span className="text-xs font-bold">f</span>
              </button>
            </div>

            {/* Center - Copyright */}
            <div className="text-center text-xs space-y-2 flex-1">
              <div className="flex flex-wrap justify-center items-center gap-1">
                <Link href="/privacy" className="hover:underline">
                  Privacy Policy
                </Link>
                <span>|</span>
                <span>China Good Quality Core Drill Rig Supplier.</span>
              </div>
              <p>©2011-2025 Jiangsu Sinocoredrill Exploration Equipment Co., Ltd. All Rights Reserved. Mobile Site.</p>
              <Link href="/chat" className="hover:underline block">
                Want to know more about us? Chat Now
              </Link>
            </div>

            {/* Right - Navigation */}
            <nav className="flex flex-wrap justify-center lg:justify-end gap-1 text-xs">
              <Link href="/" className="hover:underline">Home</Link>
              <span>|</span>
              <Link href="/products" className="hover:underline">Products</Link>
              <span>|</span>
              <Link href="/about" className="hover:underline">About Us</Link>
              <span>|</span>
              <Link href="/factory" className="hover:underline">Factory Tour</Link>
              <span>|</span>
              <Link href="/contact" className="hover:underline">Contacts</Link>
              <span>|</span>
              <Link href="/sitemap" className="hover:underline">Sitemap</Link>
            </nav>
          </div>
        </div>
      </footer>
      
      {/* WhatsApp Chat Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button className="bg-green-500 hover:bg-green-600 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110">
          <span className="text-white text-xl">💬</span>
        </button>
      </div>
    </>
  );
}

