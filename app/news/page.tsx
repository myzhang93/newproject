import Header from '../components/Header';
import Footer from '../components/Footer';
import NewsSidebar from '../components/NewsSidebar';
import NewsList from '../components/NewsList';

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      <div className="max-w-[1400px] mx-auto w-full px-8 flex flex-1 overflow-hidden gap-4" style={{ minHeight: 'calc(100vh - 100px)' }}>
        <NewsSidebar />
        <main className="flex-1 bg-white min-h-0 overflow-y-auto">
          <NewsList />
        </main>
      </div>
      <Footer />
    </div>
  );
}

