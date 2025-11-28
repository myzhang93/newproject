'use client';

import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Link from 'next/link';

interface FrontMatter {
  title?: string;
  description?: string;
  featured_image?: string;
  date?: string;
  author?: string;
  [key: string]: any;
}

export default function NewsDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const [md, setMd] = useState('');
  const [frontMatter, setFrontMatter] = useState<FrontMatter | null>(null);
  const [mdContent, setMdContent] = useState('');
  const [newsId, setNewsId] = useState('');
  const [mdLoading, setMdLoading] = useState(true);

  // 解析frontmatter
  const parseFrontMatter = (text: string): { frontMatter: FrontMatter | null; content: string } => {
    if (!text.startsWith('---')) {
      return { frontMatter: null, content: text };
    }

    const endIndex = text.indexOf('---', 3);
    if (endIndex === -1) {
      return { frontMatter: null, content: text };
    }

    const frontMatterText = text.substring(3, endIndex).trim();
    const content = text.substring(endIndex + 3).trim();

    // 简单的frontmatter解析
    const frontMatter: FrontMatter = {};
    frontMatterText.split('\n').forEach((line) => {
      const colonIndex = line.indexOf(':');
      if (colonIndex > 0) {
        const key = line.substring(0, colonIndex).trim();
        let value = line.substring(colonIndex + 1).trim();
        // 移除引号
        if ((value.startsWith('"') && value.endsWith('"')) || 
            (value.startsWith("'") && value.endsWith("'"))) {
          value = value.slice(1, -1);
        }
        frontMatter[key] = value;
      }
    });

    return { frontMatter, content };
  };

  useEffect(() => {
    (async () => {
      const { id } = await params;
      setNewsId(id);
      
      // 尝试加载markdown文件
      setMdLoading(true);
      fetch(`/docs/${id}.md`)
        .then((r) => {
          if (r.ok) {
            return r.text();
          } else {
            return Promise.reject('文件不存在');
          }
        })
        .then((text) => {
          const parsed = parseFrontMatter(text);
          setMd(text); // 保存完整的markdown用于显示
          setFrontMatter(parsed.frontMatter);
          setMdContent(parsed.content);
          setMdLoading(false);
        })
        .catch(() => {
          setMd('');
          setFrontMatter(null);
          setMdContent('');
          setMdLoading(false);
        });
    })();
  }, [params]);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      <div className="max-w-[1400px] mx-auto w-full px-8 flex-1">
        <div className="py-6">
          {/* Breadcrumb */}
          <div className="mb-4">
            <p className="text-sm text-gray-600">
              <Link href="/" className="hover:text-red-600">Home</Link>
              {' > '}
              <Link href="/news" className="hover:text-red-600">News</Link>
              {' > '}
              <span className="text-gray-900">Company News</span>
            </p>
          </div>

          {/* Markdown 内容和右侧表单 */}
          {mdLoading ? (
            <div className="border-t border-gray-200 pt-8 pb-8">
              <div className="mx-auto px-6 py-4">
                <p className="text-gray-500">Loading markdown content...</p>
              </div>
            </div>
          ) : md ? (
            <div className="border-t border-gray-200 pt-8 pb-8">
              <div className="flex gap-8">
                {/* 左侧文章内容 */}
                <article className="flex-1 prose" style={{ maxWidth: 'calc(100% - 400px)' }}>
                  {/* 显示markdown内容 - markdown中的标题会自动渲染 */}
                  <ReactMarkdown 
                    remarkPlugins={[remarkGfm]}
                    components={{
                      // 自定义图片组件以支持外部链接
                      img: ({ node, ...props }) => (
                        <img {...props} alt={props.alt || ''} className="max-w-full h-auto rounded-lg my-6" />
                      ),
                      // 自定义表格样式
                      table: ({ node, ...props }) => (
                        <div className="overflow-x-auto my-6">
                          <table {...props} className="w-full border-collapse border border-gray-300" />
                        </div>
                      ),
                      // 自定义链接，在新标签页打开外部链接
                      a: ({ node, href, ...props }) => {
                        const isExternal = href?.startsWith('http');
                        return (
                          <a 
                            href={href} 
                            {...props} 
                            target={isExternal ? '_blank' : undefined}
                            rel={isExternal ? 'noopener noreferrer' : undefined}
                            className="text-blue-600 hover:text-blue-800 underline"
                          />
                        );
                      },
                    }}
                  >
                    {mdContent || md}
                  </ReactMarkdown>
                </article>
                
                {/* 右侧固定表单 */}
                <aside className="w-80 flex-shrink-0">
                  <div className="sticky top-24">
                    <div className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm">
                      <h3 className="text-lg font-bold text-gray-900 mb-3">Send Your Inquiry</h3>
                      <form className="space-y-2.5">
                        <div>
                          <label htmlFor="name" className="block text-xs font-medium text-gray-700 mb-0.5">
                            Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                            placeholder="Your Name"
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-xs font-medium text-gray-700 mb-0.5">
                            Email <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                            placeholder="your.email@example.com"
                          />
                        </div>
                        <div>
                          <label htmlFor="phone" className="block text-xs font-medium text-gray-700 mb-0.5">
                            Phone
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                            placeholder="Your Phone Number"
                          />
                        </div>
                        <div>
                          <label htmlFor="company" className="block text-xs font-medium text-gray-700 mb-0.5">
                            Company
                          </label>
                          <input
                            type="text"
                            id="company"
                            name="company"
                            className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                            placeholder="Your Company Name"
                          />
                        </div>
                        <div>
                          <label htmlFor="message" className="block text-xs font-medium text-gray-700 mb-0.5">
                            Message <span className="text-red-500">*</span>
                          </label>
                          <textarea
                            id="message"
                            name="message"
                            rows={3}
                            required
                            className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
                            placeholder="Please describe your inquiry..."
                          />
                        </div>
                        <button
                          type="submit"
                          className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-md text-sm font-semibold transition-colors mt-2"
                        >
                          Submit Inquiry
                        </button>
                      </form>
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          ) : (
            <div className="border-t border-gray-200 pt-8 pb-8">
              <div className="mx-auto px-6 py-4">
                <p className="text-gray-500">Content not found.</p>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}

