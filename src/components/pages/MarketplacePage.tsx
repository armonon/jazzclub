import ProductCard from '../ui/ProductCard';
import Section from '../ui/Section';

const products = [
  { id: 1, name: 'Jazz Experience Tee', price: 38, image: '/tee.jpg', description: 'Premium cotton tee, LA jazz vibes.' },
  { id: 2, name: 'Vinyl: LA Sessions', price: 28, image: '/vinyl.jpg', description: 'Limited edition vinyl from LA artists.' },
  { id: 3, name: 'Art Print: Sax in Color', price: 45, image: '/artprint.jpg', description: 'Vibrant print by local artist.' },
];

export default function MarketplacePage() {
  return (
    <Section title="Marketplace" subtitle="Curated goods from LA’s creative scene.">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </Section>
  );
}
