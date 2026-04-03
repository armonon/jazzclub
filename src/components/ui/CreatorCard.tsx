type Creator = {
  id: number;
  name: string;
  role: string;
  image: string;
  bio: string;
};

export default function CreatorCard({ creator }: { creator: Creator }) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col gap-2 border border-gray-100 hover:shadow-xl transition items-center text-center">
      <img src={creator.image} alt={creator.name} className="w-24 h-24 object-cover rounded-full mb-2 border-4 border-indigo-100" />
      <h3 className="text-lg font-semibold text-gray-900">{creator.name}</h3>
      <div className="text-xs uppercase tracking-widest text-indigo-500 font-bold">{creator.role}</div>
      <p className="text-gray-700 mt-2">{creator.bio}</p>
      <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition">View Profile</button>
    </div>
  );
}
