import { useQuery } from "@tanstack/react-query";
import { getProducts } from "api";

export const useGetProducts = function () {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });
  return { data, isLoading, isError, error };
};
