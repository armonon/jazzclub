import Section from '../ui/Section';

export default function AboutPage() {
  return (
    <Section title="About The Jazz Experience" subtitle="Our mission: Elevate LA’s creative community.">
      <div className="prose max-w-2xl mx-auto">
        <p>
          The Jazz Experience is a creative hub for artists, musicians, and fans. We curate events, connect creators, and showcase the best of LA’s jazz and art culture. Our platform is built for collaboration, discovery, and celebration of urban creativity.
        </p>
        <p>
          Want to collaborate or have questions? Reach out via our contact page.
        </p>
      </div>
    </Section>
  );
}
