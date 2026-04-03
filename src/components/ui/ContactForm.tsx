import Button from './Button';

export default function ContactForm() {
  return (
    <form className="space-y-6 max-w-xl mx-auto bg-white p-8 rounded shadow">
      <div>
        <label className="block text-sm font-medium text-gray-700">Name</label>
        <input className="mt-1 block w-full border-gray-300 rounded shadow-sm" placeholder="Your name" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Email</label>
        <input type="email" className="mt-1 block w-full border-gray-300 rounded shadow-sm" placeholder="you@email.com" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Message</label>
        <textarea className="mt-1 block w-full border-gray-300 rounded shadow-sm" rows={4} placeholder="How can we help?" />
      </div>
      <Button type="submit">Send Message</Button>
    </form>
  );
}
