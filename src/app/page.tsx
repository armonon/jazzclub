
import Section from '../components/ui/Section';
import EventCard from '../components/ui/EventCard';
import CreatorCard from '../components/ui/CreatorCard';
import ProductCard from '../components/ui/ProductCard';
import Button from '../components/ui/Button';

const featuredEvents = [
  { id: 1, title: 'Jazz Night at The Echo', date: '2026-04-10', location: 'Echo Park, LA', type: 'Live', description: 'A night of modern jazz with local legends.' },
  { id: 2, title: 'Art & Jazz Fusion', date: '2026-04-15', location: 'Downtown LA', type: 'Exhibit', description: 'Where visual art meets improvisation.' },
];
const featuredCreators = [
  { id: 1, name: 'Ava Blue', role: 'Vocalist', image: '/ava.jpg', bio: 'Soulful jazz singer blending classic and modern.' },
  { id: 2, name: 'Miles Sketch', role: 'Visual Artist', image: '/miles.jpg', bio: 'Urban murals and jazz-inspired canvases.' },
];
const featuredProducts = [
  { id: 1, name: 'Jazz Experience Tee', price: 38, image: '/tee.jpg', description: 'Premium cotton tee, LA jazz vibes.' },
  { id: 2, name: 'Vinyl: LA Sessions', price: 28, image: '/vinyl.jpg', description: 'Limited edition vinyl from LA artists.' },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-indigo-900 via-indigo-700 to-indigo-400 text-white py-24 px-4 text-center flex flex-col items-center justify-center">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 tracking-tight drop-shadow-lg">The Jazz Experience</h1>
        <p className="text-xl md:text-2xl max-w-2xl mx-auto mb-8 font-medium drop-shadow">A creative community for jazz, art, and culture in Los Angeles.</p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Button as="a" href="/events">Explore Events</Button>
          <Button as="a" href="/marketplace" className="bg-white text-indigo-700 hover:bg-indigo-100">Shop Marketplace</Button>
        </div>
      </section>

      {/* Featured Events */}
      <Section title="Featured Events" subtitle="Upcoming experiences you can’t miss.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
        <div className="mt-6 text-center">
          <Button as="a" href="/events">See All Events</Button>
        </div>
      </Section>

      {/* Featured Creators */}
      <Section title="Featured Creators" subtitle="Meet the artists and makers.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredCreators.map(creator => (
            <CreatorCard key={creator.id} creator={creator} />
          ))}
        </div>
        <div className="mt-6 text-center">
          <Button as="a" href="/creators">View All Creators</Button>
        </div>
      </Section>

      {/* Featured Products */}
      <Section title="Marketplace Picks" subtitle="Curated goods from LA’s creative scene.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-6 text-center">
          <Button as="a" href="/marketplace">Shop All Products</Button>
        </div>
      </Section>

      {/* Call to Action */}
      <Section title="Get Involved" subtitle="Submit your event, art, or product and join the movement.">
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Button as="a" href="/submit">Submit Now</Button>
          <Button as="a" href="/contact" className="bg-white text-indigo-700 hover:bg-indigo-100">Contact Us</Button>
        </div>
      </Section>
    </>
  );
}
