import Button from './Button';

export default function SubmitForm() {
  return (
    <form className="space-y-6 max-w-xl mx-auto bg-white p-8 rounded shadow">
      <div>
        <label className="block text-sm font-medium text-gray-700">Submission Type</label>
        <select className="mt-1 block w-full border-gray-300 rounded shadow-sm">
          <option>Event</option>
          <option>Artist</option>
          <option>Product</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Name / Title</label>
        <input className="mt-1 block w-full border-gray-300 rounded shadow-sm" placeholder="Your name or event/product title" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Description</label>
        <textarea className="mt-1 block w-full border-gray-300 rounded shadow-sm" rows={4} placeholder="Tell us about it..." />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Contact Email</label>
        <input type="email" className="mt-1 block w-full border-gray-300 rounded shadow-sm" placeholder="you@email.com" />
      </div>
      <Button type="submit">Submit</Button>
    </form>
  );
}
