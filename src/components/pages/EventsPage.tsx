import EventCard from '../ui/EventCard';
import Section from '../ui/Section';

const events = [
  { id: 1, title: 'Jazz Night at The Echo', date: '2026-04-10', location: 'Echo Park, LA', type: 'Live', description: 'A night of modern jazz with local legends.' },
  { id: 2, title: 'Art & Jazz Fusion', date: '2026-04-15', location: 'Downtown LA', type: 'Exhibit', description: 'Where visual art meets improvisation.' },
  { id: 3, title: 'Sunset Rooftop Jam', date: '2026-04-20', location: 'Hollywood', type: 'Jam', description: 'Open jam for musicians and fans.' },
];

export default function EventsPage() {
  return (
    <Section title="Events" subtitle="Discover, attend, and vibe with LA’s creative community.">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {events.map(event => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
      {/* Placeholder for filters */}
      <div className="mt-8 flex gap-4">
        <input className="input input-bordered" placeholder="Date" />
        <input className="input input-bordered" placeholder="Type" />
        <input className="input input-bordered" placeholder="Location" />
      </div>
    </Section>
  );
}
