export default function Section({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <section className="py-12 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2 tracking-tight">{title}</h2>
        {subtitle && <p className="text-lg text-gray-600 mb-8">{subtitle}</p>}
        {children}
      </div>
    </section>
  );
}
