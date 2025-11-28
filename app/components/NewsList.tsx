'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { getNewsMetaFromMd } from '../utils/newsData';

interface NewsItem {
  id: string;
  title: string;
  image: string;
  date: string;
  description: string;
}

const defaultNewsData: NewsItem[] = [
  {
    id: '1',
    title: 'What is a Core Drill Rig?',
    image: '/news/core-drill-rig.jpg',
    date: '2025-08-26 18:02:25',
    description: 'A Core Drill Rig is a specialized piece of equipment designed to drill cylindrical core samples from deep within the earth...',
  },
  {
    id: '2',
    title: 'What is a core drill used for?',
    image: '/news/core-drill-bits.jpg',
    date: '2025-08-26 18:04:23',
    description: 'The purpose of a core drill is to cut large holes through masonry surfaces like brick, concrete, cement, sandstone, stucco, and tile...',
  },
  {
    id: '3',
    title: 'What is the core drilling technique?',
    image: '/news/core-sample.jpg',
    date: '2025-08-26 18:06:17',
    description: 'The core drilling technique is a specialized method used to extract cylindrical samples (cores) from hard materials such as rock, concrete, soil, or asphalt...',
  },
  {
    id: '4',
    title: "Peru's Mining Growth Highlights Rising Demand for Advanced Drilling Solutions",
    image: '/news/peru-mining.jpg',
    date: '2025-08-26 11:06:23',
    description: 'August 25, 2025 - Wuxi, China - Peru\'s Ministry of Energy and Mines announced this week that the country\'s metal production rose significantly...',
  },
  {
    id: '5',
    title: 'High-Performance Diamond Core Drill Bits from SINOCOREDRILL Enhance Exploration Efficiency',
    image: '/news/diamond-bits.jpg',
    date: '2025-08-15 15:13:29',
    description: 'Wuxi, China - SINOCOREDRILL has expanded its product portfolio with advanced Diamond Core Drill Bits designed for geological exploration, mining, and geotechnical engineering...',
  },
  {
    id: '6',
    title: 'SINOCOREDRILL Launches THD-280 Horizontal Directional Drilling Rig for Versatile Underground Projects',
    image: '/news/hdd-rig.jpg',
    date: '2025-08-15 15:08:37',
    description: 'Wuxi, China - SINOCOREDRILL has officially introduced the THD-280 Horizontal Directional Drilling Rig, a high-performance solution designed for urban infrastructure...',
  },
  {
    id: '7',
    title: 'Showcasing Our Automated Drill Pipe Production Line to Russian Visitors',
    image: '/news/russian-visitors.jpg',
    date: '2025-08-14 13:24:06',
    description: 'Yesterday, our factory hosted two Russian clients for an on-site inspection of our advanced drill pipe production facilities...',
  },
  {
    id: '8',
    title: 'Diamond Core Bit Product Introduction',
    image: '/news/diamond-core-bit-intro.jpg',
    date: '2025-07-28 10:23:34',
    description: 'A Diamond Core Bit is a cutting-edge tool used for drilling and extracting core samples from rock formations and other hard materials...',
  },
  {
    id: '9',
    title: 'Diamond Core Bit Applications',
    image: '/news/diamond-applications.jpg',
    date: '2025-07-28 10:24:10',
    description: 'Applications: Geological Exploration: Used extensively in geological investigations, diamond core bits help extract undisturbed rock samples...',
  },
  {
    id: '10',
    title: 'Singapore Client Visits SINOCOREDRILL Factory for In-Depth Technical Exchange',
    image: '/news/singapore-visit.jpg',
    date: '2025-06-26 14:03:52',
    description: 'We were honored to welcome a valued client from Singapore to our SINOCOREDRILL manufacturing base yesterday...',
  },
];

const ITEMS_PER_PAGE = 10;

export default function NewsList() {
  const [newsData, setNewsData] = useState<NewsItem[]>(defaultNewsData);
  const [currentPage, setCurrentPage] = useState(1);
  
  // 加载第一个新闻的md数据
  useEffect(() => {
    getNewsMetaFromMd('1').then((meta) => {
      if (meta) {
        setNewsData((prev) => {
          const updated = [...prev];
          updated[0] = {
            id: '1',
            title: meta.title,
            image: meta.image,
            date: meta.date,
            description: meta.description,
          };
          return updated;
        });
      }
    });
  }, []);
  
  const totalPages = Math.ceil(newsData.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentNews = newsData.slice(startIndex, endIndex);

  return (
    <div className="flex-1 py-5 pl-4">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Company News</h1>
      
      <div className="space-y-6">
        {currentNews.map((news) => (
          <div key={news.id} className="flex gap-4 border-b border-gray-200 pb-6">
            <div className="w-32 h-24 bg-gray-100 rounded flex-shrink-0 flex items-center justify-center overflow-hidden relative">
              {news.image && news.image !== '/news/default.jpg' ? (
                <img 
                  src={news.image} 
                  alt={news.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const placeholder = target.parentElement?.querySelector('.image-placeholder');
                    if (placeholder) placeholder.classList.remove('hidden');
                  }}
                />
              ) : null}
              <span className={`image-placeholder text-xs text-gray-400 ${news.image && news.image !== '/news/default.jpg' ? 'hidden' : ''}`}>Image</span>
            </div>
            <div className="flex-1">
              <Link href={`/news/${news.id}`}>
                <h2 className="text-lg font-semibold text-gray-900 mb-2 hover:text-red-600 transition cursor-pointer">
                  {news.title}
                </h2>
              </Link>
              <p className="text-xs text-gray-500 mb-2">[{news.date}]</p>
              <p className="text-sm text-gray-700 mb-3 line-clamp-2">{news.description}</p>
              <Link 
                href={`/news/${news.id}`}
                className="text-red-600 hover:text-red-700 text-sm font-medium inline-block"
              >
                Read More →
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="mt-8 flex items-center justify-center gap-1 flex-wrap text-sm">
        <span className="text-gray-600">Page {currentPage} of {totalPages}</span>
        <span className="text-gray-400 mx-1">|</span>
        <button
          onClick={() => setCurrentPage(1)}
          disabled={currentPage === 1}
          className="px-2 py-1 border border-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          title="First page"
        >
          |&lt;
        </button>
        <button
          onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className="px-2 py-1 border border-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          title="Previous page"
        >
          &lt;&lt;
        </button>
        
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`px-3 py-1 border rounded ${
              currentPage === page
                ? 'bg-yellow-400 text-black border-yellow-400 font-semibold'
                : 'border-gray-300 hover:bg-gray-50'
            }`}
          >
            {page}
          </button>
        ))}
        
        <button
          onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          className="px-2 py-1 border border-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          title="Next page"
        >
          &gt;&gt;
        </button>
        <button
          onClick={() => setCurrentPage(totalPages)}
          disabled={currentPage === totalPages}
          className="px-2 py-1 border border-gray-300 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          title="Last page"
        >
          &gt;|
        </button>
      </div>
    </div>
  );
}

