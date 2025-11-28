import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ProductList from './components/ProductList';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      <div className="max-w-[1400px] mx-auto w-full px-8 flex flex-1 overflow-hidden gap-4" style={{ minHeight: 'calc(100vh - 100px)' }}>
        <Sidebar />
        <main className="flex-1 bg-white min-h-0 overflow-y-auto">
          <ProductList />
        </main>
      </div>
      <Footer />
    </div>
  );
}
