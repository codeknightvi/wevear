import { getProduct } from "query/getProducts";
import { useEffect } from "react";

export default function ProductPage() {
  const { data } = getProduct();
  useEffect(() => {
    console.log("data", data);
  }, []);

  return <div className="text-amber-200">test</div>;
}
