type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
};

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col gap-2 border border-gray-100 hover:shadow-xl transition">
      <img src={product.image} alt={product.name} className="w-full h-40 object-cover rounded mb-2" />
      <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
      <div className="text-indigo-600 font-bold text-lg">${product.price}</div>
      <p className="text-gray-700 mt-2">{product.description}</p>
      <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition">Buy Now</button>
    </div>
  );
}
