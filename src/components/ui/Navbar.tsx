import Link from 'next/link';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/events', label: 'Events' },
  { href: '/marketplace', label: 'Marketplace' },
  { href: '/creators', label: 'Creators' },
  { href: '/submit', label: 'Submit' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  return (
    <nav className="w-full bg-white/90 backdrop-blur border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <Link href="/" className="text-2xl font-extrabold tracking-tight text-indigo-700">
          The Jazz Experience
        </Link>
        <ul className="flex gap-6 text-sm font-semibold">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="hover:text-indigo-600 transition">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
