import './App.css'
import imageHeadphone from './assets/image-headphone.png'
import imagePhone from './assets/image-phone.png'
import imageSmartWatch from './assets/image-smartwatch.png'
import imageAirpods from './assets/image-airpods.png'
import ProductCard from './components/ProductCard';

const products = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 199.99,
    image: imageHeadphone,
    variants: [
      { label: "Midnight Black", inStock: false },
      { label: "Arctic White", inStock: true },
      { label: "Ocean Blue", inStock: false },
    ],
  },
  {
    id: 2,
    name: "Apple iPhone 16 Pro Max",
    price: 1399.99,
    image: imagePhone,
    variants: [
      { label: "Titanium Silver", inStock: true },
      { label: "Classic Black", inStock: false },
    ],
  },
  {
    id: 3,
    name: "Apple Watch 9",
    price: 699.99,
    image: imageSmartWatch,
    variants: [
      { label: "Shiny Pink", inStock: false },
      { label: "Classic Black", inStock: true },
    ],
  },
  {
    id: 4,
    name: "Apple Airpods 3",
    price: 299.99,
    image: imageAirpods,
    variants: [
      { label: "Clasic Black", inStock: true },
      { label: "Cloud White", inStock: true },
    ],
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
            <h1 className="text-4xl font-bold text-foreground mb-2">
              Product Showcase
            </h1>
            <p className="text-lg text-muted-foreground">
              Modern, responsive product cards with variant selection
            </p>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
