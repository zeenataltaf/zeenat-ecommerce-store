import { prisma } from "../app/lib/prisma"; // adjust path if needed

export default async function Home() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });

  // 👇 Extract type automatically from products
  type Product = (typeof products)[number];

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Products</h1>

      <div className="space-y-4">
        {products.map((product: Product) => (
          <div
            key={product.id}
            className="p-4 border rounded flex justify-between"
          >
            <span>{product.name}</span>
            <span>${product.price}</span>
          </div>
        ))}
      </div>
    </div>
  );
}