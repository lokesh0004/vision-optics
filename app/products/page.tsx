const products = [
  { name: "RayBan Frame", price: "₹1999", img: "/images/rayban.jpg" },
  { name: "Crizal Lens", price: "₹1499", img: "/images/crizal.jpg" },
];

export default function ProductsPage() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-10">
      {products.map((item, i) => (
        <div key={i} className="border p-4 rounded shadow">
          <img src={item.img} alt={item.name} className="w-full h-40 object-cover" />
          <h3 className="mt-2 text-xl">{item.name}</h3>
          <p className="text-green-600">{item.price}</p>
        </div>
      ))}
    </div>
  )
}
