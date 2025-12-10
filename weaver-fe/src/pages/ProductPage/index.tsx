import { Product } from "@_types";
import { useGetProducts } from "@hooks/query/getProducts";
import { useEffect } from "react";

export default function ProductPage() {
  const { data: products, isLoading, error } = useGetProducts();

  useEffect(() => {
    console.log("products", products);
  }, []);

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading users.</p>;

  return (
    <div className="flex gap-2">
      {isLoading ? (
        <div>loading</div>
      ) : (
        products?.data.map((p: Product) => (
          <div key={p.id} className="flex flex-col">
            <div className="h-[150px] w-[200px] bg-primary" />
            <div>{p.title}</div>${p.price}
          </div>
        ))
      )}
    </div>
  );
}
