import CreatorCard from '../ui/CreatorCard';
import Section from '../ui/Section';

const creators = [
  { id: 1, name: 'Ava Blue', role: 'Vocalist', image: '/ava.jpg', bio: 'Soulful jazz singer blending classic and modern.' },
  { id: 2, name: 'Miles Sketch', role: 'Visual Artist', image: '/miles.jpg', bio: 'Urban murals and jazz-inspired canvases.' },
  { id: 3, name: 'DJ Groove', role: 'DJ/Producer', image: '/groove.jpg', bio: 'Spinning rare grooves and LA beats.' },
];

export default function CreatorsPage() {
  return (
    <Section title="Creators" subtitle="Meet the artists, musicians, and makers.">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {creators.map(creator => (
          <CreatorCard key={creator.id} creator={creator} />
        ))}
      </div>
    </Section>
  );
}
