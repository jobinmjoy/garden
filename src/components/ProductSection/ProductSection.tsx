import ProductCard from "../ProductCard/ProductCard";


const products = [
  { name: "Wooden Set", price: "$250" },
  { name: "Planter Box", price: "$60" },
  { name: "Garden Bench", price: "$150" },
];

export default function ProductSection() {
  return (
    <section className="py-16 px-6 md:px-20">

      <h2 className="text-3xl font-bold text-center text-green-900 mb-10">
        Our Products
      </h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p, i) => (
          <ProductCard key={i} product={p} />
        ))}
      </div>

    </section>
  );
}
