import products from './data/products';
import ProductCard from '../src/components/productCard';

function App() {
  return (
    <div className="min-h-screen bg-stone-50 p-6">
      <header className="text-center py-10">
        <h1 className="text-4xl font-black text-green-900 uppercase tracking-widest">
          🍃 Kanneliya Tea Hub
        </h1>
        <p className="text-gray-600 mt-2 font-medium">Pure Ceylon Tea from the Heart of the Forest</p>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </main>
    </div>
  );
}

export default App;