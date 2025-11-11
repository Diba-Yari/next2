import { notFound } from "next/navigation";

export default function ProductDetails({ params }) {
  const { id } = params;
  if (parseInt(id) > 3) return notFound(); // فقط ۳ محصول داریم

  return (
    <div>
      <h2>Product Details</h2>
      <p>Product ID: {id}</p>
    </div>
  );
}
