'use client';

import Link from 'next/link';

export default function ProductDetail({ productId }: { productId: string }) {
  // For now, we'll hardcode the data for the specific product
  const product = {
    id: productId,
    name: 'Medium To Hard Formation Impregnated Diamond Core Drill Bit bq nq hq pq',
    category: 'Diamond Core Bit',
    images: [
      '/product-image-1.jpg',
      '/product-image-2.jpg',
      '/product-image-3.jpg',
      '/product-image-4.jpg',
    ],
    details: {
      placeOfOrigin: 'China',
      brandName: 'SINOCOREDRILL',
      certification: 'ISO9001、OEM',
      modelNumber: 'BWL NWL HWL PWL',
    },
    payment: {
      minimumOrderQuantity: 'N/A',
      packagingDetails: 'Sea Delivery Package',
      deliveryTime: 'Based on Detailed Order',
      paymentTerms: 'T/T, L/C',
      supplyAbility: 'Based on Detailed Order',
    },
  };

  return (
    <div className="py-6">
      {/* Breadcrumb */}
      <div className="mb-4">
        <p className="text-sm text-gray-600">
          <Link href="/" className="hover:text-red-600">Home</Link>
          {' > '}
          <Link href="/" className="hover:text-red-600">Products</Link>
          {' > '}
          <Link href="/" className="hover:text-red-600">{product.category}</Link>
          {' > '}
          <span className="text-gray-900">{product.name}</span>
        </p>
      </div>

      {/* Product Title */}
      <h1 className="text-2xl font-bold mb-6 text-gray-900">{product.name}</h1>

      {/* Main Product Content */}
      <div className="flex gap-6 mb-8">
        {/* Left Sidebar - Thumbnails */}
        <div className="w-24 flex-shrink-0">
          <div className="flex flex-col gap-2">
            {product.images.map((img, index) => (
              <div
                key={index}
                className="w-full aspect-square border border-gray-200 rounded bg-gray-100 flex items-center justify-center cursor-pointer hover:border-red-500 transition"
              >
                <span className="text-xs text-gray-400">Thumb {index + 1}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right - Main Image and Details */}
        <div className="flex-1 flex gap-6">
          {/* Main Product Image */}
          <div className="flex-1">
            <div className="w-full aspect-square border border-gray-200 rounded bg-gray-100 flex items-center justify-center mb-4">
              <span className="text-gray-400">Main Product Image</span>
            </div>
            
            {/* Certifications */}
            <div className="flex items-center gap-4">
              <div className="px-3 py-1 bg-blue-100 text-blue-800 text-xs rounded">ISO 9001 SGS</div>
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
              <div className="px-3 py-1 bg-blue-700 text-white text-xs font-bold rounded">CE</div>
            </div>
          </div>

          {/* Product Details Section */}
          <div className="w-80 flex-shrink-0">
            <div className="border border-gray-200 rounded p-4 mb-4">
              <h3 className="font-bold text-lg mb-3 text-gray-800">Product Details:</h3>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="font-semibold text-gray-700">Place of Origin:</span>
                  <span className="ml-2 text-gray-600">{product.details.placeOfOrigin}</span>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">Brand Name:</span>
                  <span className="ml-2 text-gray-600">{product.details.brandName}</span>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">Certification:</span>
                  <span className="ml-2 text-gray-600">{product.details.certification}</span>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">Model Number:</span>
                  <span className="ml-2 text-gray-600">{product.details.modelNumber}</span>
                </div>
              </div>
            </div>

            <div className="border border-gray-200 rounded p-4 mb-4">
              <h3 className="font-bold text-lg mb-3 text-gray-800">Payment & Shipping Terms:</h3>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="font-semibold text-gray-700">Minimum Order Quantity:</span>
                  <span className="ml-2 text-gray-600">{product.payment.minimumOrderQuantity}</span>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">Packaging Details:</span>
                  <span className="ml-2 text-gray-600">{product.payment.packagingDetails}</span>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">Delivery Time:</span>
                  <span className="ml-2 text-gray-600">{product.payment.deliveryTime}</span>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">Payment Terms:</span>
                  <span className="ml-2 text-gray-600">{product.payment.paymentTerms}</span>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">Supply Ability:</span>
                  <span className="ml-2 text-gray-600">{product.payment.supplyAbility}</span>
                </div>
              </div>
            </div>

            {/* Chat Now Button */}
            <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded font-semibold transition">
              Chat Now
            </button>
          </div>
        </div>
      </div>

      {/* Contact and Inquiry Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8 border-t border-gray-200 pt-8">
        {/* Contact Details */}
        <div>
          <h3 className="text-red-600 font-bold text-lg mb-4">Contact Details</h3>
          <div className="space-y-2 text-sm text-gray-700 mb-4">
            <p className="font-semibold">Jiangsu Sinocoredrill Exploration Equipment Co., Ltd</p>
            <p>Contact Person: Amelia</p>
            <p>Tel: 86-18051930311</p>
            <p>Fax: 86-510-82752846</p>
          </div>
          <div className="flex gap-2">
            <button className="w-10 h-10 bg-green-500 rounded flex items-center justify-center text-white hover:bg-green-600 transition">
              <span>📧</span>
            </button>
            <button className="w-10 h-10 bg-green-500 rounded flex items-center justify-center text-white hover:bg-green-600 transition">
              <span>💬</span>
            </button>
            <button className="w-10 h-10 bg-green-500 rounded flex items-center justify-center text-white hover:bg-green-600 transition">
              <span>💚</span>
            </button>
            <button className="w-10 h-10 bg-blue-500 rounded flex items-center justify-center text-white hover:bg-blue-600 transition">
              <span>S</span>
            </button>
          </div>
        </div>

        {/* Inquiry Form */}
        <div>
          <h3 className="text-red-600 font-bold text-lg mb-4">Send your inquiry directly to us</h3>
          <textarea
            className="w-full h-32 border border-gray-300 rounded p-3 mb-2 text-sm"
            placeholder={`Send your inquiry to our good quality ${product.name} products.`}
          />
          <p className="text-xs text-gray-500 mb-4">(0 / 3000)</p>
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded font-semibold transition flex items-center gap-2">
            <span>📧</span>
            Contact Now
          </button>
        </div>
      </div>

      {/* Best Products */}
      <div className="mb-8">
        <h3 className="text-red-600 font-bold text-xl mb-4 border-b-2 border-red-600 pb-2 inline-block">
          Best Products
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex gap-3 border border-gray-200 rounded p-3 hover:shadow-md transition cursor-pointer">
              <div className="w-24 h-24 bg-gray-100 rounded flex-shrink-0 flex items-center justify-center">
                <span className="text-xs text-gray-400">Image</span>
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-700 line-clamp-2">
                  Diamond Core Drill Bits HW Casing Shoes Rod Shoe With High...
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Other Products */}
      <div>
        <h3 className="text-red-600 font-bold text-xl mb-4 border-b-2 border-red-600 pb-2 inline-block">
          Other Products
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-4">
          {[1, 2, 3, 4, 5].map((item) => (
            <div key={item} className="border border-gray-200 rounded overflow-hidden hover:shadow-md transition cursor-pointer">
              <div className="relative bg-gray-100 aspect-square">
                <div className="absolute top-0 right-0 w-0 h-0 border-l-[20px] border-l-transparent border-t-[20px] border-t-red-600"></div>
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-xs text-gray-400">Image</span>
                </div>
              </div>
              <div className="flex items-center justify-center gap-2 py-2 bg-gray-50">
                <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs">🌐</div>
                <div className="w-5 h-5 bg-gray-600 rounded-full flex items-center justify-center text-white text-xs">⚙</div>
                <div className="px-2 py-0.5 bg-blue-700 text-white text-xs font-bold rounded">CE</div>
              </div>
              <div className="p-3">
                <p className="text-sm text-gray-700 line-clamp-2">
                  Single Tube T2-46 T2-76 T2-86 T2-101 Abrasive Hard Rock
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

