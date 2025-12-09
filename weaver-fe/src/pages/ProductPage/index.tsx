import { useGetPorducts } from "@hooks/query/getProducts";
import { useEffect } from "react";

export default function ProductPage() {
  const { data } = useGetPorducts();
  useEffect(() => {
    console.log("data", data);
  }, []);

  return <div className="text-amber-200">test</div>;
}
