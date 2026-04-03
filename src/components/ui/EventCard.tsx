type Event = {
  id: number;
  title: string;
  date: string;
  location: string;
  type: string;
  description: string;
};

export default function EventCard({ event }: { event: Event }) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col gap-2 border border-gray-100 hover:shadow-xl transition">
      <div className="text-xs uppercase tracking-widest text-indigo-500 font-bold">{event.type}</div>
      <h3 className="text-lg font-semibold text-gray-900">{event.title}</h3>
      <div className="text-sm text-gray-600">{event.date} • {event.location}</div>
      <p className="text-gray-700 mt-2">{event.description}</p>
      <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition">View Details</button>
    </div>
  );
}
