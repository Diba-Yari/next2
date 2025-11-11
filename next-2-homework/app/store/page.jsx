import Link from "next/link";

export default function Store() {
  const products = [
    { id: 1, name: "Shoes" },
    { id: 2, name: "T-Shirt" },
    { id: 3, name: "Watch" },
  ];

  return (
    <div>
      <h1>Store Page</h1>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            <Link href={`/store/${p.id}`}>{p.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
