type Props = {
    product: {
      name: string;
      price: string;
    };
  };

  export default function ProductCard({ product }: Props) {
    return (
      <div className="bg-white rounded-xl shadow hover:shadow-lg transition p-4">

        <div className="h-40 bg-gray-200 rounded mb-4" />

        <h3 className="text-lg font-semibold">{product.name}</h3>

        <p className="text-yellow-600 font-bold">{product.price}</p>

        <button className="mt-3 w-full bg-green-700 text-white py-2 rounded hover:bg-green-800">
          View Product
        </button>

      </div>
    );
  }
