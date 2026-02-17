import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Banner from './components/Banner';
import Breadcrumb from './components/Breadcrumb';
import ProductCard from './components/ProductCard';
import DataSection from './components/DataSection';

function App() {
  return (
    <div className="flex h-screen w-full bg-[#F5F5F5] overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <Header />

        {/* Banner */}
        <Banner />

        {/* Scrollable Content */}
        <div className="flex-1 overflow-auto p-6">
          <div className="flex flex-col gap-4 max-w-[1200px] mx-auto">
            {/* Breadcrumb */}
            <Breadcrumb />

            {/* Product Card */}
            <ProductCard />

            {/* Data Section */}
            <DataSection />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
